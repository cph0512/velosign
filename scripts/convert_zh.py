#!/usr/bin/env python3
# 簡轉繁（OpenCC s2twp，台灣用語）＋人工詞表覆寫。輸入：官方 zh 翻譯 chunk；輸出：同格式檔。
import json, re, sys
from opencc import OpenCC
cc = OpenCC('s2twp')
# 人工覆寫（在 s2twp 之後套用；先長詞後短詞）。台灣常用語。
OVR = [
 ("籤了名","簽了名"),("請求籤署","請求簽署"),
 ("許可權","權限"),("獲取","取得"),
 ("轉到","前往"),("條結果","筆結果"),("你們","各位"),("你","您"),
 ("專案","項目"),("信封","文件包"),("活動套餐","目前方案"),("套餐","方案"),("IP 地址","IP 位址"),("門戶","入口網站"),("直鏈","直接連結"),
 ("常規","一般"),("驗證級別","驗證層級"),("拒籤","拒絕簽署"),
 ("發件人","寄件者"),("舉報","檢舉"),("收件人","收件者"),("當前","目前"),("許可證","授權"),("憑據","憑證"),("響應頭","回應標頭"),("響應","回應"),("反饋","回饋"),("自定義","自訂"),("域名","網域名稱"),("例項","實例"),("型別","類型"),("會話","工作階段"),("條目","項目"),
 ("所有者","擁有者"),("禁用","停用"),("重置","重設"),("訪問","存取"),("標籤頁","分頁"),("引數","參數"),("身份","身分"),("提供商","供應商"),("激活","啟用"),("應用程序","應用程式"),("通過","透過"),("在線","線上"),("登陸","登入"),("預覽","預覽"),("上載","上傳"),("渠道","管道"),("優化","最佳化"),
 ('檔案', '檔案'), ('文檔','文件'), ('文檔','文件'), ('郵箱','電子郵件'), ('信箱','電子郵件信箱'),
 ('預設','預設'), ('使用者','使用者'), ('用戶','使用者'), ('默認','預設'), ('默認','預設'),
 ('軟件','軟體'), ('網絡','網路'), ('鏈接','連結'), ('連結','連結'), ('下載','下載'), ('登錄','登入'), ('註銷','登出'),
 ('數據庫','資料庫'), ('數據','資料'), ('信息','訊息'), ('消息','訊息'), ('視頻','影片'), ('屏幕','螢幕'),
 ('設置','設定'), ('服務器','伺服器'), ('伺服器','伺服器'), ('接口','介面'), ('界面','介面'), ('用戶端','用戶端'),
 ('客戶端','用戶端'), ('密鑰','金鑰'), ('令牌','權杖'), ('緩存','快取'), ('字段','欄位'), ('欄位','欄位'),
 ('模板','範本'), ('範本','範本'), ('回收站','資源回收筒'), ('收件箱','收件匣'), ('發件箱','寄件匣'), ('郵件','電子郵件'),
 ('電子電子郵件','電子郵件'), ('簽名','簽名'), ('簽署人','簽署人'), ('收件人','收件人'), 
 ('創建','建立'), ('保存','儲存'), ('導入','匯入'), ('導出','匯出'), ('上傳','上傳'), ('點擊','按一下'), ('單擊','按一下'),
 ('搜索','搜尋'), ('質量','品質'), ('支持','支援'), ('運行','執行'), ('調用','呼叫'), ('回調','回呼'), ('調試','除錯'),
 ('組織','組織'), ('團隊','團隊'), ('帳戶','帳號'), ('賬戶','帳號'), ('賬號','帳號'), ('賬單','帳單'), ('賬','帳'),
 ('打印','列印'), ('文件夾','資料夾'), ('目錄','目錄'), ('權限','權限'), ('郵件地址','電子郵件地址'), ('地址','地址'),
 ('頁面','頁面'), ('驗證碼','驗證碼'), ('二維碼','QR 碼'), ('兩步','兩步驟'), ('雙重','雙重'), ('日誌','日誌'),
 ('審計','稽核'), ('審計日誌','稽核日誌'), ('證書','證書'), ('完成證書','完成證書'), ('認證','驗證'),
 ("您目前有一個目前方案，將於","您目前的方案將於"),("您目前有一個目前方案。","您目前的方案仍有效。")
]
def conv(s):
    if not re.search(r'[㐀-鿿]', s): return s
    t = cc.convert(s)
    for a,b in OVR: t = t.replace(a,b)
    EXACT={'組':'群組','組織':'組織'}
    t = EXACT.get(t,t)
    t = re.sub(r'(?<![A-Za-z])TA(?![A-Za-z])','對方',t)
    while '電子電子' in t or '電子郵件電子郵件' in t: t = t.replace('電子電子','電子').replace('電子郵件電子郵件','電子郵件')
    return t
def walk(x):
    if isinstance(x,str): return conv(x)
    if isinstance(x,list): return [walk(i) for i in x]
    if isinstance(x,dict): return {k:walk(v) for k,v in x.items()}
    return x
IDENT=len(sys.argv)>3
SUPP={}
import os
_sp=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','data','supp.tsv')
for _l in open(_sp,encoding='utf-8'):
    _l=_l.rstrip('\n')
    if '\t' in _l:
        _k,_v=_l.split('\t',1); SUPP[_k]=_v
def tmpl(v):
    out=[];pos=0
    for m in re.finditer(r'\{([A-Za-z0-9_]+)\}',v):
        if m.start()>pos: out.append(v[pos:m.start()])
        out.append([m.group(1)]); pos=m.end()
    if pos<len(v): out.append(v[pos:])
    return out

def main(src,dst):
    s=open(src,encoding='utf-8').read()
    m=re.search(r'JSON\.parse\((`|")(.*)\1\)',s,re.S)
    q=m.group(1); raw=m.group(2)
    if q=='`': data=json.loads(re.sub(r'\\(.)',lambda mm: mm.group(1) if mm.group(1) in '\\`$' else mm.group(0),raw))
    else: data=json.loads(json.loads('"'+raw+'"'))
    out=data if IDENT else walk(data)
    if not IDENT:
        out['h1IXFK']=['繁體中文']
        nsup=0
        for k,v in SUPP.items():
            if k in out and not re.search(r'[㐀-鿿]',json.dumps(data[k],ensure_ascii=False)):
                out[k]=tmpl(v); nsup+=1
        print('supplement applied',nsup)
    js=json.dumps(out,ensure_ascii=False,separators=(',',':'))
    if q=='`':
        js=js.replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
        res=s[:m.start(2)]+js+s[m.end(2):]
    else:
        res=s[:m.start(2)]+json.dumps(js,ensure_ascii=False)[1:-1]+s[m.end(2):]
    open(dst,'w',encoding='utf-8').write(res)
    n=sum(1 for k in data if conv(json.dumps(data[k],ensure_ascii=False))!=json.dumps(data[k],ensure_ascii=False))
    print(dst,len(data),'messages; changed',n)
main(sys.argv[1],sys.argv[2])
