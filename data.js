// 两侧动图的跳转地址，以后只改这里
const AD_LINK = 'https://www.baidu.com';

// 宠物狗分类数据
const CATEGORIES = [
  { key: 'all',       name: '全部',   icon: '🐾' },
  { key: 'toy',       name: '玩赏犬', icon: '🎀' },
  { key: 'sporting',  name: '运动犬', icon: '🏃' },
  { key: 'working',   name: '工作犬', icon: '🛡️' },
  { key: 'herding',   name: '牧羊犬', icon: '🐑' },
  { key: 'hound',     name: '狩猎犬', icon: '🏹' },
  { key: 'terrier',   name: '梗犬',   icon: '⚡' },
  { key: 'nonsport',  name: '非运动', icon: '🎈' },
];

const BREEDS = [
  // 玩赏犬
  { name:'比熊', en:'Bichon Frise', cat:'toy', size:'小型', face:'🐩',
    tags:['亲人','不掉毛','爱粘人'], life:'12-15年', origin:'法国/西班牙',
    desc:'蓬松雪白的"棉花糖"，性格温顺活泼，对人极友好，适合公寓饲养。' },
  { name:'博美', en:'Pomeranian', cat:'toy', size:'小型', face:'🦊',
    tags:['机警','爱叫','娇小'], life:'12-16年', origin:'德国',
    desc:'体型娇小却警觉性极高，像一只小狐狸，适合陪伴但训练需耐心。' },
  { name:'吉娃娃', en:'Chihuahua', cat:'toy', size:'小型', face:'🐕',
    tags:['忠诚','胆大','护主'], life:'14-18年', origin:'墨西哥',
    desc:'世界最小犬种之一，性格大胆，对主人极度忠诚。' },
  { name:'贵宾(泰迪)', en:'Poodle', cat:'toy', size:'小型', face:'🐩',
    tags:['聪明','不掉毛','易训'], life:'12-15年', origin:'法国',
    desc:'智商排行第2的犬种，造型百变，是最受欢迎的家庭犬之一。' },

  // 运动犬
  { name:'金毛寻回', en:'Golden Retriever', cat:'sporting', size:'大型', face:'🦮',
    tags:['温和','亲子','爱水'], life:'10-12年', origin:'苏格兰',
    desc:'脾气温和，对孩子和陌生人都很友善，是最经典的家庭伴侣犬之一。' },
  { name:'拉布拉多', en:'Labrador', cat:'sporting', size:'大型', face:'🐕‍🦺',
    tags:['导盲','聪明','活泼'], life:'10-12年', origin:'加拿大',
    desc:'世界上最流行的工作与伴侣犬，常被用作导盲犬和搜救犬。' },
  { name:'可卡', en:'Cocker Spaniel', cat:'sporting', size:'中型', face:'🐶',
    tags:['耳朵长','温柔','活跃'], life:'12-15年', origin:'英国',
    desc:'垂耳大眼，优雅迷人，运动量中等，很适合家庭。' },

  // 工作犬
  { name:'哈士奇', en:'Siberian Husky', cat:'working', size:'大型', face:'🐺',
    tags:['二哈','拆家','耐寒'], life:'12-15年', origin:'西伯利亚',
    desc:'精力极度旺盛，缺乏运动会"拆家"，表情包届头牌。' },
  { name:'阿拉斯加', en:'Alaskan Malamute', cat:'working', size:'大型', face:'🐺',
    tags:['温顺','雪橇','毛厚'], life:'10-14年', origin:'阿拉斯加',
    desc:'比哈士奇更沉稳的雪橇犬，体型更大，适合气温较低的地区。' },
  { name:'萨摩耶', en:'Samoyed', cat:'working', size:'大型', face:'🤍',
    tags:['微笑天使','雪白','友善'], life:'12-14年', origin:'俄罗斯',
    desc:'嘴角上扬像在微笑，被誉为"微笑天使"，脾气温顺。' },
  { name:'罗威纳', en:'Rottweiler', cat:'working', size:'大型', face:'🐕',
    tags:['护卫','威武','忠诚'], life:'9-10年', origin:'德国',
    desc:'肌肉发达、护主能力强的护卫犬，需要专业训练与社交。' },

  // 牧羊犬
  { name:'边境牧羊', en:'Border Collie', cat:'herding', size:'中型', face:'🐕',
    tags:['智商第一','运动','牧羊'], life:'12-15年', origin:'英国',
    desc:'智商榜首，学习能力极强，需要大量脑力和体力活动。' },
  { name:'德国牧羊', en:'German Shepherd', cat:'herding', size:'大型', face:'🐕‍🦺',
    tags:['警犬','聪明','护卫'], life:'9-13年', origin:'德国',
    desc:'世界上最常见的工作犬之一，被广泛用于警用、军用和搜救。' },
  { name:'柯基', en:'Welsh Corgi', cat:'herding', size:'小型', face:'🐶',
    tags:['短腿','蜜桃臀','活泼'], life:'12-15年', origin:'威尔士',
    desc:'腿短身长，臀部圆润，英国女王最爱的犬种，智商高、精力旺。' },
  { name:'喜乐蒂', en:'Shetland Sheepdog', cat:'herding', size:'中型', face:'🐕',
    tags:['温顺','美丽','敏感'], life:'12-14年', origin:'苏格兰',
    desc:'外形像迷你版苏牧，优雅聪明，对主人非常依恋。' },

  // 狩猎犬
  { name:'比格', en:'Beagle', cat:'hound', size:'中型', face:'🐶',
    tags:['嗅觉强','活泼','史努比'], life:'12-15年', origin:'英国',
    desc:'史努比原型，嗅觉灵敏，活泼好动，天生喜欢追踪。' },
  { name:'腊肠', en:'Dachshund', cat:'hound', size:'小型', face:'🌭',
    tags:['短腿','勇敢','固执'], life:'12-16年', origin:'德国',
    desc:'身长腿短像香肠，原本用来捕獾，勇敢而独立。' },
  { name:'灵缇', en:'Greyhound', cat:'hound', size:'大型', face:'🐕',
    tags:['极速','温柔','瘦长'], life:'10-14年', origin:'埃及/英国',
    desc:'陆地上奔跑速度最快的犬种之一，时速可达 70km/h，室内却很安静。' },

  // 梗犬
  { name:'西高地白梗', en:'West Highland Terrier', cat:'terrier', size:'小型', face:'🤍',
    tags:['雪白','勇敢','独立'], life:'13-15年', origin:'苏格兰',
    desc:'一身纯白短毛的小勇士，自信独立，像一团小棉花。' },
  { name:'雪纳瑞', en:'Schnauzer', cat:'terrier', size:'小-中型', face:'🧔',
    tags:['老头','不掉毛','警觉'], life:'12-15年', origin:'德国',
    desc:'方形胡须像老爷爷，机警活泼，掉毛少，适合过敏体质。' },
  { name:'牛头梗', en:'Bull Terrier', cat:'terrier', size:'中型', face:'🥚',
    tags:['蛋头','肌肉','固执'], life:'10-14年', origin:'英国',
    desc:'鸡蛋形的脑袋辨识度拉满，肌肉结实，个性独立。' },

  // 非运动
  { name:'柴犬', en:'Shiba Inu', cat:'nonsport', size:'中型', face:'🦊',
    tags:['表情包','独立','日系'], life:'12-15年', origin:'日本',
    desc:'日本国宝级犬种，表情丰富，是网络表情包的常客。' },
  { name:'斗牛犬', en:'Bulldog', cat:'nonsport', size:'中型', face:'🐶',
    tags:['憨厚','打呼噜','不耐热'], life:'8-10年', origin:'英国',
    desc:'憨态可掬的"小矮胖"，性格温和懒散，呼吸道较敏感怕热。' },
  { name:'松狮', en:'Chow Chow', cat:'nonsport', size:'中型', face:'🦁',
    tags:['紫舌','毛多','冷淡'], life:'11-13年', origin:'中国',
    desc:'原产中国的古老犬种，紫色舌头是独特标志，性格较独立。' },
  { name:'八哥', en:'Pug', cat:'nonsport', size:'小型', face:'🐶',
    tags:['褶皱脸','温顺','打呼'], life:'12-15年', origin:'中国',
    desc:'满脸褶皱的小可爱，脾气温顺，很适合与家人一起"沙发瘫"。' },
];
