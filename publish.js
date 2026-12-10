var subdomains = [
    'thu',  // 清华大学 (Tsinghua University)
    'pku',  // 北京大学 (Peking University)
    'fdu',  // 复旦大学 (Fudan University)
    'sjtu', // 上海交通大学 (Shanghai Jiao Tong University)
    'zju',  // 浙江大学 (Zhejiang University)
    'nju',  // 南京大学 (Nanjing University)
    'xmu',  // 厦门大学 (Xiamen University)
    'sysu', // 中山大学 (Sun Yat-sen University)
    'whu',  // 武汉大学 (Wuhan University)
    'jlu',  // 吉林大学 (Jilin University)
    'scu',  // 四川大学 (Sichuan University)
    'ruc',  // 中国人民大学 (Renmin University of China)
    'bnu',  // 北京师范大学 (Beijing Normal University)
    'nku',  // 南开大学 (Nankai University)
    'tju',  // 同济大学 (Tongji University)
    'sdu',  // 山东大学 (Shandong University)
    'hust', // 华中科技大学 (Huazhong University of Science and Technology)
    'xjtu',  // 西安交通大学 (Xi'an Jiaotong University)
    'hit',  // 哈尔滨工业大学 Harbin Institute of Technology
];
function getRandomSubdomain() {
    var index = Math.floor(Math.random() * subdomains.length);
    return subdomains[index];
}
function getRandomString() {
    var result = '';
    var characters = 'abcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for ( var i = 0; i < 3; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}
var emails = [
    '<a href="mailto:yuedaoai8@gmail.com">yuedaoai8@gmail.com</a>',
    '<a href="https://x.com/YueDaoAI" target="_blank" rel="noopener noreferrer">X：@YueDaoAI</a>',
    '<a href="https://t.me/yuedaoai" target="_blank" rel="noopener noreferrer">Telegram 社群：@yuedaoai</a>'
];

var newestUrls = [
    'http://yuedaoai.com/',
];

var otherUrls = [
    'https://yuedaoai.pages.dev/',
    'https://yuedaoai.github.io/',
];
var foreverUrls = [
    'http://yuedao.net/',
];
var notices = [
    '* PC 和 Android 用户推荐使用 Chrome（谷歌浏览器），iPhone 用户推荐使用自带的 Safari 浏览器。',
    '* 大陆地区用户如无法访问永久中转地址，可尝试使用 VPN 或代理。',
	'* 建议大陆地区用户截图保存此页，并收藏备用发布页。'
];

//生成从minNum到maxNum的随机数
function randomNum(minNum,maxNum){ 
    switch(arguments.length){ 
        case 1: 
            return parseInt(Math.random()*minNum+1,10); 
        break; 
        case 2: 
            return parseInt(Math.random()*(maxNum-minNum+1)+minNum,10); 
        break; 
            default: 
                return 0; 
            break; 
    } 
} 

function createFieldElem(option) {
    var title = option.title;
    var items = option.items;
    var plainText = option.plainText;
    var classStr = option.classStr;
    var text = option.text;

    var fieldElem = document.createElement('div');
    var fieldClass = ['field', classStr].join(' ');
    fieldElem.setAttribute('class', fieldClass);

    var titleElem = document.createElement('h4');
    titleElem.setAttribute('class', 'title');
    titleElem.innerHTML = title;
    fieldElem.appendChild(titleElem);
  
        var ulElem = document.createElement('ul');
 
    
    var htmlStr = ''
    for (var i = 0; i < items.length; i++) {
        if (plainText) {
            htmlStr = htmlStr + '<li>' + items[i] + '</li>';
        } else {
            htmlStr = htmlStr + '<li><a href="' + items[i] + '" target="_blank">' + items[i] + '</a></li>';
        }
    }

    // For text
    if (text) {
        htmlStr = htmlStr + '<li class="text">' + text + '</li>';
    }

    ulElem.innerHTML = htmlStr;
    fieldElem.appendChild(ulElem);
    return fieldElem;
}

window.onload = function () {
    var mainElem = document.getElementById('main');
    // append logo
    var logoElem = document.createElement('div');
    logoElem.setAttribute('class', 'brand');
    logoElem.setAttribute('id', 'logo');
    logoElem.innerHTML = ' <img src="logo.png?v=2" alt="月岛 AI" width="180" style="margin-bottom: 10px;"/>'
    mainElem.appendChild(logoElem);

    //收藏  ‘<br /> \n <br /> <br /> 按 <font color=red><b>Ctrl+D</b></font> 收藏此页，永不迷路
    var newFavoritesElem =  createFieldElem({title: '<font color=red><b>Ctrl+D</b></font> 收藏此页，永不迷路', items: ""});
    mainElem.appendChild(newFavoritesElem);
    // newest urls
    var newestFieldElem = createFieldElem({title: '最新地址', items: newestUrls, text: '这是月岛 AI 的主站入口。'});
    mainElem.appendChild(newestFieldElem);

    // other urls
    var otherFieldElem = createFieldElem({title: '备用地址发布页<br />建议收藏以下地址，方便找回月岛', items: otherUrls});
    mainElem.appendChild(otherFieldElem);

    // email
    var mailFieldElem = createFieldElem({title: '官方联系方式', text: '需要获取最新地址时，可通过邮箱或社群联系月岛。', items: emails, plainText: true});
    mainElem.appendChild(mailFieldElem);

    // forever urls
    var foreverFieldElem = createFieldElem({title: '永久中转地址', items: foreverUrls, text: '主站打不开时，可在这里查询最新入口。'});
    mainElem.appendChild(foreverFieldElem);

    // Description
    var noticeFieldElem = createFieldElem({title: '注意事项', items: notices, plainText: true, classStr: 'desc'});
    mainElem.appendChild(noticeFieldElem);
}
