const support=[
 'Need help with the game?|Email us with your device model, iOS version, game version, and what happened. For a purchase issue, include the item name and approximate time. Please leave out passwords and payment details.',
 '游戏遇到了问题？|请通过邮件告诉我们设备型号、iOS 版本、游戏版本和遇到的问题。如果涉及购买，请附上商品名称和大致购买时间。请勿发送密码或支付信息。',
 '遊戲遇到問題嗎？|請來信告訴我們裝置型號、iOS 版本、遊戲版本及遇到的問題。如涉及購買，請附上商品名稱和大約購買時間。請勿提供密碼或付款資料。',
 'ゲームでお困りですか？|端末の機種、iOS とゲームのバージョン、発生した問題をメールでお知らせください。購入に関するお問い合わせには商品名とおおよその購入日時を添えてください。パスワードや決済情報は送らないでください。',
 '게임 이용에 도움이 필요하신가요?|기기 모델, iOS 버전, 게임 버전과 문제 상황을 이메일로 알려 주세요. 구매 관련 문의라면 상품명과 대략적인 구매 시간도 적어 주세요. 비밀번호나 결제 정보는 보내지 마세요.',
 'Нужна помощь с игрой?|Напишите нам, что произошло. Укажите модель устройства, версии iOS и игры. По вопросам покупок добавьте название товара и примерное время покупки. Не отправляйте пароли и платёжные данные.'
];
function localize(){
 applyLanguage();
 const box=$('article'),page=$('main').dataset.page,mail='emupia@agent.qq.com';
 box.replaceChildren();
 document.querySelector('.links a[href="'+page+'.html"]').setAttribute('aria-current','page');
 const [question,body]=support[lang].split('|');
 const blocks=page==='support'?[{type:'h1',text:linkTexts[lang][2]},{type:'h2',text:question},{type:'p',text:body},{type:'p',text:mail}]:copy[lang];
 document.title=blocks[0].text+' · '+t[0];
 for(const {type,text} of blocks){
 const node=document.createElement(type);
 if(text.includes(mail)){
 const a=document.createElement('a');a.href='mailto:'+mail;a.textContent=mail;
 const [before,after]=text.split(mail);node.append(before,a,after);
 }else node.textContent=text;
 if(type==='li'){
 if(box.lastElementChild?.tagName!=='UL')box.append(document.createElement('ul'));
 box.lastElementChild.append(node)
 }else box.append(node);
 }
}
localize();
