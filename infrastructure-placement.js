/* World at Arms — provincial infrastructure placement */
(function(){
"use strict";
const REGION_DATA={"Argentina":[{"name":"بوئنوس‌آیرس","lat":-34.6,"lng":-58.38},{"name":"کوردوبا","lat":-31.42,"lng":-64.18},{"name":"روزاریو","lat":-32.95,"lng":-60.66},{"name":"مندوسا","lat":-32.89,"lng":-68.85},{"name":"توکومان","lat":-26.82,"lng":-65.22},{"name":"مار دل پلاتا","lat":-38,"lng":-57.55}],"South Africa":[{"name":"پرتوریا","lat":-25.75,"lng":28.19},{"name":"کیپ‌تاون","lat":-33.92,"lng":18.42},{"name":"ژوهانسبورگ","lat":-26.2,"lng":28.04},{"name":"دوربان","lat":-29.86,"lng":31.02},{"name":"پورت الیزابت","lat":-33.96,"lng":25.6},{"name":"بلومفونتن","lat":-29.12,"lng":26.22}],"Albania":[{"name":"تیرانا","lat":41.33,"lng":19.82},{"name":"دورِس","lat":41.32,"lng":19.45},{"name":"شکودر","lat":42.07,"lng":19.51},{"name":"ولوره","lat":40.47,"lng":19.49},{"name":"جیروکاستر","lat":40.08,"lng":20.14},{"name":"کورچه","lat":40.62,"lng":20.78}],"Germany":[{"name":"برلین","lat":52.52,"lng":13.4},{"name":"هامبورگ","lat":53.55,"lng":9.99},{"name":"مونیخ","lat":48.14,"lng":11.58},{"name":"کلن","lat":50.94,"lng":6.96},{"name":"فرانکفورت","lat":50.11,"lng":8.68},{"name":"درسدن","lat":51.05,"lng":13.74}],"United States":[{"name":"واشینگتن","lat":38.91,"lng":-77.04},{"name":"نیویورک","lat":40.71,"lng":-74.01},{"name":"شیکاگو","lat":41.88,"lng":-87.63},{"name":"لس‌آنجلس","lat":34.05,"lng":-118.24},{"name":"سان‌فرانسیسکو","lat":37.77,"lng":-122.42},{"name":"بوستون","lat":42.36,"lng":-71.06}],"Soviet Union":[{"name":"مسکو","lat":55.75,"lng":37.62},{"name":"لنینگراد","lat":59.93,"lng":30.34},{"name":"کی‌یف","lat":50.45,"lng":30.52},{"name":"مینسک","lat":53.9,"lng":27.57},{"name":"باکو","lat":40.41,"lng":49.87},{"name":"تاشکند","lat":41.3,"lng":69.28}],"Spain":[{"name":"مادرید","lat":40.42,"lng":-3.7},{"name":"بارسلونا","lat":41.39,"lng":2.17},{"name":"والنسیا","lat":39.47,"lng":-0.38},{"name":"سویا","lat":37.39,"lng":-5.99},{"name":"مالاگا","lat":36.72,"lng":-4.42},{"name":"بیلبائو","lat":43.26,"lng":-2.93}],"Australia":[{"name":"سیدنی","lat":-33.87,"lng":151.21},{"name":"ملبورن","lat":-37.81,"lng":144.96},{"name":"بریزبن","lat":-27.47,"lng":153.03},{"name":"پرت","lat":-31.95,"lng":115.86},{"name":"آدلاید","lat":-34.93,"lng":138.6},{"name":"کانبرا","lat":-35.28,"lng":149.13}],"Afghanistan":[{"name":"کابل","lat":34.53,"lng":69.17},{"name":"قندهار","lat":31.63,"lng":65.71},{"name":"هرات","lat":34.35,"lng":62.2},{"name":"مزارشریف","lat":36.71,"lng":67.11},{"name":"جلال‌آباد","lat":34.43,"lng":70.45},{"name":"غزنی","lat":33.55,"lng":68.42}],"Italy":[{"name":"رم","lat":41.9,"lng":12.5},{"name":"میلان","lat":45.46,"lng":9.19},{"name":"ناپل","lat":40.85,"lng":14.27},{"name":"تورین","lat":45.07,"lng":7.69},{"name":"فلورانس","lat":43.77,"lng":11.25},{"name":"پالرمو","lat":38.12,"lng":13.36}],"Iran":[{"name":"تهران","lat":35.69,"lng":51.39},{"name":"اصفهان","lat":32.65,"lng":51.67},{"name":"تبریز","lat":38.08,"lng":46.29},{"name":"مشهد","lat":36.3,"lng":59.6},{"name":"شیراز","lat":29.59,"lng":52.58},{"name":"اهواز","lat":31.32,"lng":48.67}],"Brazil":[{"name":"ریو دو ژانیرو","lat":-22.91,"lng":-43.17},{"name":"سائوپائولو","lat":-23.55,"lng":-46.63},{"name":"برازیلیا","lat":-15.79,"lng":-47.88},{"name":"سالوادور","lat":-12.97,"lng":-38.5},{"name":"رسیفی","lat":-8.05,"lng":-34.9},{"name":"پورتو آلگری","lat":-30.03,"lng":-51.23}],"United Kingdom":[{"name":"لندن","lat":51.51,"lng":-0.13},{"name":"منچستر","lat":53.48,"lng":-2.24},{"name":"بیرمنگام","lat":52.49,"lng":-1.9},{"name":"لیورپول","lat":53.41,"lng":-2.98},{"name":"ادینبرو","lat":55.95,"lng":-3.19},{"name":"گلاسگو","lat":55.86,"lng":-4.25}],"Belgium":[{"name":"بروکسل","lat":50.85,"lng":4.35},{"name":"آنتورپ","lat":51.22,"lng":4.4},{"name":"گنت","lat":51.05,"lng":3.72},{"name":"بروژ","lat":51.21,"lng":3.22},{"name":"لیژ","lat":50.63,"lng":5.57},{"name":"نامور","lat":50.47,"lng":4.87}],"Bulgaria":[{"name":"صوفیه","lat":42.7,"lng":23.32},{"name":"پلوودیو","lat":42.14,"lng":24.75},{"name":"وارنا","lat":43.21,"lng":27.91},{"name":"بورگاس","lat":42.5,"lng":27.47},{"name":"روسِه","lat":43.84,"lng":25.95},{"name":"پلفن","lat":43.42,"lng":24.62}],"Turkey":[{"name":"آنکارا","lat":39.93,"lng":32.86},{"name":"استانبول","lat":41.01,"lng":28.97},{"name":"ازمیر","lat":38.42,"lng":27.14},{"name":"آدانا","lat":37,"lng":35.32},{"name":"قونیه","lat":37.87,"lng":32.48},{"name":"ارزروم","lat":39.9,"lng":41.27}],"China":[{"name":"پکن","lat":39.9,"lng":116.4},{"name":"شانگهای","lat":31.23,"lng":121.47},{"name":"نانجینگ","lat":32.06,"lng":118.8},{"name":"ووهان","lat":30.59,"lng":114.3},{"name":"گوانگ‌ژو","lat":23.13,"lng":113.26},{"name":"چونگ‌کینگ","lat":29.56,"lng":106.55}],"Denmark":[{"name":"کپنهاگ","lat":55.68,"lng":12.57},{"name":"آرهوس","lat":56.16,"lng":10.2},{"name":"اودنسه","lat":55.4,"lng":10.39},{"name":"آلبورگ","lat":57.05,"lng":9.92},{"name":"اسبیِرگ","lat":55.47,"lng":8.45},{"name":"روسکیله","lat":55.64,"lng":12.08}],"Romania":[{"name":"بخارست","lat":44.43,"lng":26.1},{"name":"کلوژ","lat":46.77,"lng":23.59},{"name":"تیمیشوارا","lat":45.75,"lng":21.23},{"name":"یاش","lat":47.16,"lng":27.59},{"name":"براشوف","lat":45.66,"lng":25.61},{"name":"کنستانتسا","lat":44.18,"lng":28.65}],"Japan":[{"name":"توکیو","lat":35.68,"lng":139.69},{"name":"اوساکا","lat":34.69,"lng":135.5},{"name":"کیوتو","lat":35.01,"lng":135.77},{"name":"یوکوهاما","lat":35.44,"lng":139.64},{"name":"ناگویا","lat":35.18,"lng":136.91},{"name":"هیروشیما","lat":34.39,"lng":132.46}],"Saudi Arabia":[{"name":"ریاض","lat":24.71,"lng":46.68},{"name":"جده","lat":21.49,"lng":39.19},{"name":"مکه","lat":21.39,"lng":39.86},{"name":"مدینه","lat":24.47,"lng":39.61},{"name":"دمام","lat":26.42,"lng":50.09},{"name":"طائف","lat":21.27,"lng":40.42}],"France":[{"name":"پاریس","lat":48.86,"lng":2.35},{"name":"مارسی","lat":43.3,"lng":5.37},{"name":"لیون","lat":45.76,"lng":4.84},{"name":"بوردو","lat":44.84,"lng":-0.58},{"name":"لیل","lat":50.63,"lng":3.06},{"name":"تولوز","lat":43.6,"lng":1.44}],"Finland":[{"name":"هلسینکی","lat":60.17,"lng":24.94},{"name":"تورکو","lat":60.45,"lng":22.27},{"name":"تامپره","lat":61.5,"lng":23.76},{"name":"اولو","lat":65.01,"lng":25.47},{"name":"ویپوری","lat":60.71,"lng":28.75},{"name":"کوپیو","lat":62.89,"lng":27.68}],"Canada":[{"name":"اتاوا","lat":45.42,"lng":-75.7},{"name":"مونترآل","lat":45.5,"lng":-73.57},{"name":"تورنتو","lat":43.65,"lng":-79.38},{"name":"ونکوور","lat":49.28,"lng":-123.12},{"name":"کبک","lat":46.81,"lng":-71.21},{"name":"کلگری","lat":51.05,"lng":-114.07}],"Poland":[{"name":"ورشو","lat":52.23,"lng":21.01},{"name":"کراکوف","lat":50.06,"lng":19.94},{"name":"لودز","lat":51.76,"lng":19.46},{"name":"پوزنان","lat":52.41,"lng":16.93},{"name":"گدانسک","lat":54.35,"lng":18.65},{"name":"لووف","lat":49.84,"lng":24.03}],"Hungary":[{"name":"بوداپست","lat":47.5,"lng":19.04},{"name":"دبرسن","lat":47.53,"lng":21.63},{"name":"سگد","lat":46.25,"lng":20.15},{"name":"میشکولتس","lat":48.1,"lng":20.78},{"name":"پچ","lat":46.07,"lng":18.23},{"name":"گیور","lat":47.69,"lng":17.63}],"Norway":[{"name":"اسلو","lat":59.91,"lng":10.75},{"name":"برگن","lat":60.39,"lng":5.32},{"name":"تروندهایم","lat":63.43,"lng":10.39},{"name":"استاوانگر","lat":58.97,"lng":5.73},{"name":"ترومسو","lat":69.65,"lng":18.96},{"name":"کریستیان‌ساند","lat":58.15,"lng":8}],"Netherlands":[{"name":"آمستردام","lat":52.37,"lng":4.9},{"name":"روتردام","lat":51.92,"lng":4.48},{"name":"لاهه","lat":52.08,"lng":4.31},{"name":"اوترخت","lat":52.09,"lng":5.12},{"name":"آیندهوون","lat":51.44,"lng":5.48},{"name":"خرونینگن","lat":53.22,"lng":6.57}],"Venezuela":[{"name":"کاراکاس","lat":10.48,"lng":-66.9},{"name":"ماراکایبو","lat":10.65,"lng":-71.63},{"name":"والنسیا","lat":10.16,"lng":-68},{"name":"بارکیسیمتو","lat":10.07,"lng":-69.32},{"name":"سیوداد بولیوار","lat":8.13,"lng":-63.55},{"name":"ماتورین","lat":9.75,"lng":-63.18}],"Yugoslavia":[{"name":"بلگراد","lat":44.79,"lng":20.45},{"name":"زاگرب","lat":45.81,"lng":15.98},{"name":"لیوبلیانا","lat":46.06,"lng":14.51},{"name":"سارایوو","lat":43.86,"lng":18.41},{"name":"اسکوپیه","lat":41.998,"lng":21.43},{"name":"نووی‌ساد","lat":45.27,"lng":19.83}],"Greece":[{"name":"آتن","lat":37.98,"lng":23.73},{"name":"تسالونیکی","lat":40.64,"lng":22.94},{"name":"پاتراس","lat":38.25,"lng":21.73},{"name":"لاریسا","lat":39.64,"lng":22.42},{"name":"ولوس","lat":39.36,"lng":22.94},{"name":"هراکلیون","lat":35.34,"lng":25.13}],"Slovakia":[{"name":"براتیسلاوا","lat":48.15,"lng":17.11},{"name":"کوشیتسه","lat":48.72,"lng":21.26},{"name":"پرشوف","lat":49,"lng":21.24},{"name":"ژیلینا","lat":49.22,"lng":18.74},{"name":"نیترا","lat":48.31,"lng":18.09},{"name":"بانسکا بیستریتسا","lat":48.74,"lng":19.15}],"New Zealand":[{"name":"ولینگتون","lat":-41.29,"lng":174.78},{"name":"اوکلند","lat":-36.85,"lng":174.76},{"name":"کرایست‌چرچ","lat":-43.53,"lng":172.64},{"name":"داندین","lat":-45.88,"lng":170.5},{"name":"همیلتون","lat":-37.79,"lng":175.28},{"name":"نپیر","lat":-39.49,"lng":176.91}],"Ethiopia":[{"name":"آدیس‌آبابا","lat":9.03,"lng":38.74},{"name":"دیره‌داوه","lat":9.6,"lng":41.85},{"name":"هرر","lat":9.31,"lng":42.13},{"name":"گوندار","lat":12.6,"lng":37.47},{"name":"مکله","lat":13.5,"lng":39.47},{"name":"جیمّا","lat":7.67,"lng":36.83}],"Switzerland":[{"name":"برن","lat":46.95,"lng":7.45},{"name":"زوریخ","lat":47.38,"lng":8.54},{"name":"ژنو","lat":46.2,"lng":6.14},{"name":"بازل","lat":47.56,"lng":7.59},{"name":"لوزان","lat":46.52,"lng":6.63},{"name":"لوگانو","lat":46,"lng":8.95}],"Sweden":[{"name":"استکهلم","lat":59.33,"lng":18.07},{"name":"گوتنبرگ","lat":57.71,"lng":11.97},{"name":"مالمو","lat":55.6,"lng":13},{"name":"اوپسالا","lat":59.86,"lng":17.64},{"name":"لینشوپینگ","lat":58.41,"lng":15.62},{"name":"اومئو","lat":63.83,"lng":20.26}],"Portugal":[{"name":"لیسبون","lat":38.72,"lng":-9.14},{"name":"پورتو","lat":41.16,"lng":-8.63},{"name":"کویمبرا","lat":40.21,"lng":-8.43},{"name":"براگا","lat":41.55,"lng":-8.43},{"name":"فارو","lat":37.02,"lng":-7.93},{"name":"اویراش","lat":38.7,"lng":-9.3}],"Ireland":[{"name":"دوبلین","lat":53.35,"lng":-6.26},{"name":"کورک","lat":51.9,"lng":-8.47},{"name":"گالوی","lat":53.27,"lng":-9.06},{"name":"لیمریک","lat":52.66,"lng":-8.63},{"name":"واترفورد","lat":52.26,"lng":-7.11},{"name":"دوندالک","lat":54,"lng":-6.4}],"Austria":[{"name":"وین","lat":48.2082,"lng":16.3738},{"name":"گِراتس","lat":47.0707,"lng":15.4395},{"name":"لینتس","lat":48.3069,"lng":14.2858},{"name":"اینسبروک","lat":47.2692,"lng":11.4041}],"Czechoslovakia":[{"name":"پراگ","lat":50.0755,"lng":14.4378},{"name":"برنو","lat":49.1951,"lng":16.6068},{"name":"براتیسلاوا","lat":48.1486,"lng":17.1077},{"name":"اوستراوا","lat":49.8209,"lng":18.2625}],"Croatia":[{"name":"زاگرب","lat":45.815,"lng":15.9819},{"name":"اسپلیت","lat":43.5081,"lng":16.4402},{"name":"رییکا","lat":45.3271,"lng":14.4422},{"name":"اوسییک","lat":45.555,"lng":18.6955}],"India":[{"name":"دهلی","lat":28.6139,"lng":77.209},{"name":"بمبئی","lat":19.076,"lng":72.8777},{"name":"کلکته","lat":22.5726,"lng":88.3639},{"name":"چنای","lat":13.0827,"lng":80.2707},{"name":"حیدرآباد","lat":17.385,"lng":78.4867}]};
const COUNTRY_KEY={
 "آرژانتین":"Argentina","آفریقا جنوبی":"South Africa","آفریقای جنوبی":"South Africa",
 "آلبانی":"Albania","آلمان":"Germany","آمریکا":"United States","ایالات متحده":"United States","ایالات متحده آمریکا":"United States",
 "اتحاد شوروی":"Soviet Union","اتحاد جماهیر شوروی":"Soviet Union",
 "اتریش":"Austria","اتیوپی":"Ethiopia","اتیوپی (اشغال ایتالیا)":"Ethiopia",
 "اسپانیا":"Spain","استرالیا":"Australia","اسلواکی":"Slovakia","افغانستان":"Afghanistan",
 "ایتالیا":"Italy","ایران":"Iran","ایرلند":"Ireland","برزیل":"Brazil",
 "بریتانیا":"United Kingdom","بلژیک":"Belgium","بلغارستان":"Bulgaria","پرتغال":"Portugal",
 "ترکیه":"Turkey","چکسلواکی":"Czechoslovakia","چین":"China","دانمارک":"Denmark",
 "رومانی":"Romania","ژاپن":"Japan","سوئد":"Sweden","سوئیس":"Switzerland",
 "عربستان":"Saudi Arabia","عربستان سعودی":"Saudi Arabia","فرانسه":"France","فنلاند":"Finland","کانادا":"Canada",
 "کرواسی":"Croatia","لهستان":"Poland","مجارستان":"Hungary","نروژ":"Norway",
 "نیوزیلند":"New Zealand","هلند":"Netherlands","هند":"India","ونزوئلا":"Venezuela",
 "یوگسلاوی":"Yugoslavia","یونان":"Greece","مصر":"Egypt","عراق":"Iraq"
};
const BUILDINGS={barracks:"پادگان",airfield:"فرودگاه",missile_depot:"انبار موشک"};
const PROVINCE_ADMIN_NAMES={
 "Argentina":["Argentina"],"South Africa":["South Africa"],"Albania":["Albania"],
 "Germany":["Germany"],"United States":["United States of America"],"Spain":["Spain"],
 "Australia":["Australia"],"Afghanistan":["Afghanistan"],"Italy":["Italy"],"Iran":["Iran"],
 "Brazil":["Brazil"],"United Kingdom":["United Kingdom"],"Belgium":["Belgium"],
 "Bulgaria":["Bulgaria"],"Turkey":["Turkey"],"China":["China"],"Denmark":["Denmark"],
 "Romania":["Romania"],"Japan":["Japan"],"Saudi Arabia":["Saudi Arabia"],"France":["France"],
 "Finland":["Finland"],"Canada":["Canada"],"Poland":["Poland"],"Hungary":["Hungary"],
 "Norway":["Norway"],"Netherlands":["Netherlands"],"Venezuela":["Venezuela"],"Greece":["Greece"],
 "Sweden":["Sweden"],"Switzerland":["Switzerland"],"India":["India"],"New Zealand":["New Zealand"],
 "Slovakia":["Slovakia"],"Austria":["Austria"],"Ethiopia":["Ethiopia"],"Ireland":["Ireland"],
 "Portugal":["Portugal"],"Egypt":["Egypt"],"Iraq":["Iraq"],
 "Czechoslovakia":["Czech Republic","Slovakia"],
 "Yugoslavia":["Croatia","Bosnia and Herzegovina","Republic of Serbia","Macedonia","Slovenia","Montenegro","Kosovo"],
 "Soviet Union":["Russia","Ukraine","Belarus","Georgia","Armenia","Azerbaijan","Kazakhstan","Uzbekistan","Turkmenistan","Tajikistan","Kyrgyzstan","Moldova"]
};
const RADIUS_DEGREES=2.0; // Legacy selection radius for the previous fallback flow.
let provinceRequestTimer=null;
let provinceRequestSequence=0;
const $=id=>document.getElementById(id);
let pending=null;
let modal=null,bar=null,confirmPanel=null,notice=null;
const bridge=()=>window.WAAInfrastructureBridge||null;
const normalize=s=>String(s||"").trim().replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/\s+/g," ");
const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function countryRegions(){
 const b=bridge(),state=b?.getState?.(),name=normalize(state?.myCountry?.name||state?.myCountry?.country_name);
 const key=COUNTRY_KEY[name]||Object.keys(COUNTRY_KEY).find(k=>normalize(k)===name);
 return key&&REGION_DATA[key]?{key,regions:REGION_DATA[key]}:null;
}
function injectStyles(){
 if($("waa-infra-placement-style"))return;
 const style=document.createElement("style");style.id="waa-infra-placement-style";
 style.textContent=`
 .waa-infra-modal{position:fixed;inset:0;z-index:10050;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(3,8,19,.78);backdrop-filter:blur(9px)}
 .waa-infra-modal.is-open{display:flex}
 .waa-infra-dialog{width:min(560px,100%);max-height:min(84vh,760px);overflow:auto;border:1px solid rgba(102,184,235,.42);border-radius:24px;padding:20px;background:radial-gradient(ellipse at 10% 0%,rgba(40,105,143,.25),transparent 48%),linear-gradient(150deg,#102338,#0b1729 68%,#111b30);box-shadow:0 24px 80px rgba(0,0,0,.52),inset 0 1px rgba(255,255,255,.07);color:#eaf4ff;font-family:Vazirmatn,Tahoma,sans-serif}
 .waa-infra-kicker{display:flex;align-items:center;gap:8px;color:#8fd0f5;font-size:10px;font-weight:900;letter-spacing:1px}
 .waa-infra-kicker i{width:7px;height:7px;border-radius:50%;background:#56d69a;box-shadow:0 0 12px #56d69a}
 .waa-infra-dialog h3{margin:12px 0 5px;color:#fff;font-size:20px;font-weight:900}
 .waa-infra-subtitle{margin:0 0 16px;color:#a8bed2;font-size:11px;line-height:1.9}
 .waa-infra-region-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .waa-infra-region{display:flex;align-items:center;gap:10px;min-width:0;padding:11px;border:1px solid rgba(112,164,203,.25);border-radius:14px;background:linear-gradient(135deg,rgba(31,60,85,.86),rgba(17,34,56,.94));color:#eff8ff;text-align:right;cursor:pointer;transition:transform .16s,border-color .16s,background .16s}
 .waa-infra-region:active{transform:scale(.98)}
 .waa-infra-region:hover{border-color:rgba(92,190,255,.78);background:linear-gradient(135deg,rgba(39,87,119,.96),rgba(18,43,69,.98))}
 .waa-infra-region-symbol{display:grid;place-items:center;flex:0 0 34px;width:34px;height:34px;border:1px solid rgba(91,190,255,.55);border-radius:11px;background:rgba(46,132,185,.18);color:#8ed7ff;font-size:16px}
 .waa-infra-region strong{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px}
 .waa-infra-region small{display:block;margin-top:2px;color:#91aac0;font-size:8px}
 .waa-infra-modal-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;padding-top:13px;border-top:1px solid rgba(144,184,214,.15)}
 .waa-infra-modal-foot small{color:#8fa8bf;font-size:9px}
 .waa-infra-cancel{padding:9px 16px;border:1px solid rgba(145,176,203,.28);border-radius:999px;background:rgba(255,255,255,.05);color:#dbeafa;font:inherit;font-size:11px}
 .waa-placement-bar{position:absolute;z-index:10;top:12px;left:12px;right:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 13px;border:1px solid rgba(67,193,131,.58);border-radius:15px;background:linear-gradient(135deg,rgba(6,35,30,.94),rgba(8,28,43,.94));box-shadow:0 10px 28px rgba(0,0,0,.34);color:#eafff3;font-family:Vazirmatn,Tahoma,sans-serif}
 .waa-placement-bar[hidden]{display:none}
 .waa-placement-bar strong{display:block;font-size:12px}
 .waa-placement-bar small{display:block;margin-top:2px;color:#a8d7c0;font-size:9px}
 .waa-placement-actions{display:flex;align-items:center;gap:7px;flex-shrink:0}
 .waa-placement-actions button{border:1px solid rgba(119,205,163,.38);border-radius:999px;padding:7px 11px;background:rgba(255,255,255,.06);color:#eafff3;font:inherit;font-size:10px}
 .waa-placement-actions .confirm{background:linear-gradient(110deg,#3bca82,#75d7a8);border-color:#9af0c1;color:#082719;font-weight:900}
 .waa-placement-actions .confirm:disabled{opacity:.45}
 .waa-placement-error{position:absolute;z-index:11;left:12px;right:12px;bottom:12px;padding:12px 14px;border:1px solid rgba(83,172,226,.44);border-radius:14px;background:rgba(8,22,39,.94);color:#e8f4ff;font-family:Vazirmatn,Tahoma,sans-serif;font-size:11px;line-height:1.8}
 .waa-placement-error[hidden]{display:none}
 @media(max-width:440px){.waa-infra-dialog{padding:16px;border-radius:20px}.waa-infra-dialog h3{font-size:17px}.waa-infra-region-list{gap:7px}.waa-infra-region{padding:9px;gap:7px}.waa-infra-region-symbol{width:29px;height:29px;flex-basis:29px}.waa-infra-region strong{font-size:10px}.waa-placement-bar{top:7px;left:7px;right:7px;padding:9px}.waa-placement-bar strong{font-size:10px}.waa-placement-bar small{font-size:8px}.waa-placement-actions button{padding:7px 8px;font-size:9px}}
 `;
 document.head.appendChild(style);
}
function makeUI(){
 injectStyles();
 if(!$("waaProvinceModal")){
  modal=document.createElement("div");modal.id="waaProvinceModal";modal.className="waa-infra-modal";modal.setAttribute("aria-hidden","true");
  modal.innerHTML=`<section class="waa-infra-dialog" role="dialog" aria-modal="true" aria-labelledby="waaProvinceTitle">
   <div class="waa-infra-kicker"><i></i> WORLD AT ARMS • PROVINCIAL COMMAND</div>
   <h3 id="waaProvinceTitle">فرمانده! کجا می‌خواهی بسازی؟</h3>
   <p class="waa-infra-subtitle" id="waaProvinceSubtitle">استان یا منطقه موردنظر را انتخاب کن؛ سپس محل دقیق ساخت را روی کره زمین مشخص می‌کنی.</p>
   <div class="waa-infra-region-list" id="waaProvinceOptions"></div>
   <div class="waa-infra-modal-foot"><small>فقط نقطه‌های داخل محدوده سبز قابل انتخاب هستند.</small><button type="button" class="waa-infra-cancel" id="waaProvinceClose">انصراف</button></div>
  </section>`;
  document.body.appendChild(modal);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
  $("waaProvinceClose").addEventListener("click",closeModal);
 }
 const frame=$("worldGlobeFrame");
 const host=frame?.parentElement;
 if(host&&!$("waaPlacementBar")){
  bar=document.createElement("div");bar.id="waaPlacementBar";bar.className="waa-placement-bar";bar.hidden=true;
  bar.innerHTML=`<div><strong id="waaPlacementHeading">انتخاب محل ساخت</strong><small id="waaPlacementHelp">داخل محدوده سبز استان روی کره زمین لمس کن.</small></div>
   <div class="waa-placement-actions"><button type="button" id="waaPlacementCancel">لغو</button><button type="button" class="confirm" id="waaPlacementConfirm" disabled>تأیید محل</button></div>`;
  host.appendChild(bar);
  confirmPanel=bar;
  $("waaPlacementCancel").addEventListener("click",cancelPlacement);
  $("waaPlacementConfirm").addEventListener("click",confirmPlacement);
 }
 if(host&&!$("waaPlacementError")){
  notice=document.createElement("div");notice.id="waaPlacementError";notice.className="waa-placement-error";notice.hidden=true;
  host.appendChild(notice);
 }
}
function openModalLegacy(key){
 const b=bridge(),state=b?.getState?.();
 if(!state?.myCountry?.id){showNotice("ابتدا باید کشور خودت را انتخاب کرده باشی.");return;}
 if(state.infraBusy)return;
 const info=countryRegions();
 if(!info){showNotice("فهرست ناحیه‌های این کشور هنوز در نقشه ثبت نشده است.");return;}
 pending={key,countryName:state.myCountry.name||"کشور",countryKey:info.key};
 $("waaProvinceTitle").textContent=`فرمانده! ${BUILDINGS[key]} را کجای کشورت می‌خواهی بسازی؟`;
 $("waaProvinceSubtitle").textContent=`کشور: ${state.myCountry.name} • ابتدا ناحیه را انتخاب کن؛ بعد محل دقیق را روی کره زمین مشخص می‌کنی.`;
 const list=$("waaProvinceOptions");
 list.innerHTML=info.regions.map((r,i)=>`<button type="button" class="waa-infra-region" data-region-index="${i}">
  <span class="waa-infra-region-symbol">⌖</span><span style="min-width:0"><strong>${escapeHtml(r.name)}</strong><small>ناحیه قابل ساخت • ${i+1}</small></span></button>`).join("");
 list.querySelectorAll("[data-region-index]").forEach(btn=>btn.addEventListener("click",()=>{
  const r=info.regions[Number(btn.dataset.regionIndex)];
  chooseRegion(r,Number(btn.dataset.regionIndex));
 }));
 modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");
}
function countryKeyForPlacement(){
 const state=bridge()?.getState?.();
 const countryName=normalize(state?.myCountry?.name||state?.myCountry?.country_name);
 const key=COUNTRY_KEY[countryName]||Object.values(COUNTRY_KEY).find(k=>normalize(k)===countryName)||Object.keys(COUNTRY_KEY).find(k=>normalize(k)===countryName);
 return key?{key,countryName:state?.myCountry?.name||"کشور"}:null;
}
function requestProvinceCatalog(adminNames){
 if(provinceRequestTimer)clearTimeout(provinceRequestTimer);
 const requestId="waa-provinces-"+(++provinceRequestSequence)+"-"+Date.now();
 pending.provinceRequestId=requestId;
 let attempts=0;
 const send=()=>{
  const f=frame();
  if(f?.contentWindow)f.contentWindow.postMessage({
   type:"waa-globe-provinces-request",request_id:requestId,
   country_key:pending?.countryKey||"",admin_names:adminNames
  },"*");
  attempts++;
  if(attempts<90 && pending?.provinceRequestId===requestId){
   provinceRequestTimer=setTimeout(send,350);
  }else if(pending?.provinceRequestId===requestId){
   provinceRequestTimer=null;
   $("waaProvinceSubtitle").textContent="دریافت اطلاعات استان‌ها انجام نشد. نقشه را دوباره باز کن و دوباره تلاش کن.";
  }
 };
 send();
}
function openModal(key){
 // The previous missile-storage flow is not modified by the province picker.
 if(key==="missile_depot"){openModalLegacy(key);return;}
 const b=bridge(),state=b?.getState?.();
 if(!state?.myCountry?.id){showNotice("ابتدا باید کشور خودت را انتخاب کرده باشی.");return;}
 if(state.infraBusy)return;
 const info=countryKeyForPlacement();
 if(!info){showNotice("نام کشور برای دریافت استان‌ها در نقشه ثبت نشده است.");return;}
 const adminNames=PROVINCE_ADMIN_NAMES[info.key]||[info.key];
 pending={key,countryName:info.countryName,countryKey:info.key,provinceRequestId:null};
 b?.showPage?.("mapPage");
 makeUI();
 if(!$("waaProvinceModal"))return;
 $("waaProvinceTitle").textContent=BUILDINGS[key]+" • انتخاب استان";
 $("waaProvinceSubtitle").textContent="در حال دریافت فهرست استان‌های این کشور از نقشه…";
 $("waaProvinceOptions").innerHTML='<div style="grid-column:1/-1;padding:20px;text-align:center;color:#a9c8dc">در حال بارگذاری استان‌ها…</div>';
 modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");
 requestProvinceCatalog(adminNames);
}
function receiveProvinceCatalog(event){
 const f=frame(),data=event.data||{};
 if(!f||event.source!==f.contentWindow||data.type!=="waa-globe-provinces-response")return;
 if(!pending||data.request_id!==pending.provinceRequestId)return;
 if(provinceRequestTimer)clearTimeout(provinceRequestTimer);
 provinceRequestTimer=null;
 const rows=Array.isArray(data.provinces)?data.provinces.slice():[];
 rows.sort((a,b)=>String(a.name||"").localeCompare(String(b.name||""),"fa"));
 if(!rows.length){
  $("waaProvinceSubtitle").textContent="برای این کشور در منبع فعلی تقسیمات استانیِ قابل‌اعتماد پیدا نشد؛ مختصات تقریبی جایگزین نشده است.";
  $("waaProvinceOptions").innerHTML='<div style="grid-column:1/-1;padding:16px;color:#b8cbd9;font-size:11px;line-height:2">دادهٔ استان‌های این کشور در لایهٔ جهانی موجود نیست.</div>';
  return;
 }
 pending.availableProvinces=rows;
 $("waaProvinceSubtitle").textContent="کشور: "+pending.countryName+" • یکی از استان‌های واقعی روی نقشه را انتخاب کن.";
 const list=$("waaProvinceOptions");
 list.innerHTML=rows.map((r,i)=>'<button type="button" class="waa-infra-region" data-province-index="'+i+'"><span class="waa-infra-region-symbol">⌖</span><span style="min-width:0"><strong>'+escapeHtml(r.name)+'</strong><small>استان / منطقه • '+(i+1)+'</small></span></button>').join("");
 list.querySelectorAll("[data-province-index]").forEach(btn=>btn.addEventListener("click",()=>{
  const row=rows[Number(btn.dataset.provinceIndex)];
  chooseMapProvince(row,Number(btn.dataset.provinceIndex));
 }));
}
function chooseMapProvince(region,index){
 if(!pending||!region)return;
 closeModal();
 pending={
  ...pending,region,index,
  provinceKey:pending.countryKey.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-"+String(region.key||index+1).toLowerCase().replace(/[^a-z0-9]+/g,"-"),
  regionLat:Number(region.lat),regionLng:Number(region.lng),lat:null,lng:null
 };
 const b=bridge();
 b?.showPage?.("mapPage");
 makeUI();
 bar.hidden=false;notice.hidden=true;
 $("waaPlacementHeading").textContent=BUILDINGS[pending.key]+" • "+region.name;
 $("waaPlacementHelp").textContent="نقشه روی "+region.name+" متمرکز می‌شود؛ محل ساخت را داخل دایره سبز انتخاب کن.";
 $("waaPlacementConfirm").disabled=true;
 sendGlobe({
  type:"waa-globe-placement-start",province_key:pending.provinceKey,
  province_name:region.name,province_feature_key:region.key,
  region_lat:pending.regionLat,region_lng:pending.regionLng,
  radius_degrees:Number(region.radius_degrees)||1.35
 });
 refreshMapMarkers();
}
function closeModal(){if(provinceRequestTimer){clearTimeout(provinceRequestTimer);provinceRequestTimer=null;}if(modal){modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");}}
function showNotice(message,isError=false){
 makeUI();notice.textContent=message;notice.hidden=false;
 notice.style.borderColor=isError?"rgba(255,118,118,.55)":"rgba(83,172,226,.44)";
 clearTimeout(showNotice.timer);showNotice.timer=setTimeout(()=>{if(notice)notice.hidden=true;},4200);
}
function frame(){return bridge()?.getFrame?.()||$("worldGlobeFrame");}
let placementReadyTimer=null;
function sendGlobe(message){
 let attempts=0;
 const needsAck=message?.type==="waa-globe-placement-start";
 const send=()=>{
  const f=frame();
  if(f?.contentWindow) f.contentWindow.postMessage(message,"*");
  if(needsAck && attempts++<24) placementReadyTimer=setTimeout(send,180);
  else if(!f?.contentWindow && attempts++<60) placementReadyTimer=setTimeout(send,100);
  else if(!f?.contentWindow) showNotice("قاب نقشه پیدا نشد؛ صفحه نقشه را دوباره باز کن.",true);
 };
 if(placementReadyTimer)clearTimeout(placementReadyTimer);
 send();
}
function chooseRegion(region,index){
 closeModal();
 pending={...pending,region,index,provinceKey:`${pending.countryKey.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-region-${index+1}`,regionLat:Number(region.lat),regionLng:Number(region.lng),lat:null,lng:null};
 const b=bridge();
 b?.showPage?.("mapPage");
 makeUI();
 bar.hidden=false;notice.hidden=true;
 $("waaPlacementHeading").textContent=`${BUILDINGS[pending.key]} • ${region.name}`;
 $("waaPlacementHelp").textContent="روی محدوده سبزِ استان بزن تا محل دقیق ساخت ثبت شود.";
 $("waaPlacementConfirm").disabled=true;
 sendGlobe({type:"waa-globe-placement-start",province_key:pending.provinceKey,province_name:region.name,region_lat:pending.regionLat,region_lng:pending.regionLng,radius_degrees:RADIUS_DEGREES});
 refreshMapMarkers();
}
async function refreshMapMarkers(){
 const b=bridge();if(!b?.loadMap)return;
 try{
  const result=await b.loadMap();
  sendGlobe({type:"waa-globe-infrastructure",markers:result.markers||[]});
 }catch(error){console.warn("WAA MAP INFRASTRUCTURE",error);}
}
function cancelPlacement(){
 sendGlobe({type:"waa-globe-placement-cancel"});
 if(bar)bar.hidden=true;if(notice)notice.hidden=true;
 pending=null;
 bridge()?.showPage?.("infrastructurePage");
}
async function confirmPlacement(){
 if(!pending||!Number.isFinite(pending.lat)||!Number.isFinite(pending.lng))return;
 const b=bridge();if(!b)return;
 const button=$("waaPlacementConfirm");
 button.disabled=true;button.textContent="در حال ثبت...";
 b.setBusy?.(true);
 try{
  await b.command("build",pending.key,{placement:{
   province_key:pending.provinceKey,province_name:pending.region.name,
   lat:pending.lat,lng:pending.lng,region_lat:pending.regionLat,region_lng:pending.regionLng
  }});
  b.refreshUI?.();
  sendGlobe({type:"waa-globe-placement-complete"});
  if(bar)bar.hidden=true;
  if(notice){notice.hidden=false;notice.textContent="سفارش ساخت ثبت شد. نشان ساختمان پس از تکمیل ساخت روی نقشه ظاهر می‌شود.";}
  pending=null;
  setTimeout(()=>bridge()?.showPage?.("infrastructurePage"),1400);
 }catch(error){
  button.disabled=false;button.textContent="تأیید محل";
  if(notice){notice.hidden=false;notice.textContent=error?.message||"ثبت ساخت انجام نشد؛ دوباره تلاش کن.";}
 }finally{
  b.setBusy?.(false);
 }
}
function onMapPick(event){
 const f=frame();
 if(!f||event.source!==f.contentWindow||event.data?.type!=="waa-globe-placement-picked"||!pending)return;
 const data=event.data;
 if(data.province_key!==pending.provinceKey)return;
 pending.lat=Number(data.lat);pending.lng=Number(data.lng);
 if(!Number.isFinite(pending.lat)||!Number.isFinite(pending.lng))return;
 $("waaPlacementHelp").textContent=`محل ساخت در ${pending.region.name} انتخاب شد • مختصات ${pending.lat.toFixed(3)}, ${pending.lng.toFixed(3)}`;
 $("waaPlacementConfirm").disabled=false;
}
function interceptBuildClicks(){
 document.addEventListener("click",event=>{
  const button=event.target?.closest?.("#buildingList [data-build]");
  if(!button||!Object.prototype.hasOwnProperty.call(BUILDINGS,button.dataset.build))return;
  event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
  openModal(button.dataset.build);
 },true);
}
function wrapMapPage(){
 const b=bridge();
 if(!b||window.__waaInfraShowPageWrapped||typeof window.showPage!=="function")return;
 const original=window.showPage;
 window.showPage=function(id,...args){
  const result=original.call(this,id,...args);
  if(id==="mapPage")setTimeout(refreshMapMarkers,450);
  return result;
 };
 window.__waaInfraShowPageWrapped=true;
}
function init(){
 makeUI();interceptBuildClicks();wrapMapPage();
 window.addEventListener("message",event=>{
  receiveProvinceCatalog(event);
  if(event.data?.type==="waa-globe-placement-ready" && event.source===frame()?.contentWindow){
   if(placementReadyTimer)clearTimeout(placementReadyTimer);
   placementReadyTimer=null;
  }
  onMapPick(event);
 });
 const observer=new MutationObserver(()=>{if(!window.__waaInfraShowPageWrapped)wrapMapPage();});
 observer.observe(document.documentElement,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();