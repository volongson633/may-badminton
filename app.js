'use strict';

// Giá tính theo nghìn đồng. Mỗi cặp ảnh gồm tên tệp WebP (bỏ đuôi) và liên kết nguồn.
const products = [
  {"name":"Vợt Yonex Astrox 100ZZ VA","brand":"Yonex","category":1,"price":4999,"from":true,"link":"https://shopvnb.com/vot-cau-long-yonex-astrox-100zz-va.html?cn=81","images":[["astrox","https://cdn.shopvnb.com/uploads/gallery/vot-cau-long-yonex-astrox-100zz-va-grayish-beige-chinh-hang_1758152558.webp"],["astrox-detail","https://cdn.shopvnb.com/uploads/gallery/vot-cau-long-yonex-astrox-100zz-va-grayish-beige-chinh-hang-1_1758152562.webp"]]},
  {"name":"Vợt Li-Ning Axforce 80","brand":"Li-Ning","category":1,"price":3391,"from":true,"link":"https://shopvnb.com/vot-cau-long-lining-axforce-80.html?cn=2","images":[["axforce","https://cdn.shopvnb.com/uploads/san_pham/vot-cau-long-lining-axforce-80-chinh-hang-2.webp"]]},
  {"name":"Vợt Victor Thruster Ryuga CLS","brand":"Victor","category":1,"price":986,"from":true,"link":"https://shopvnb.com/vot-cau-long-victor-thruster-ryuga-cls.html?cn=105","images":[["ryuga","https://cdn.shopvnb.com/uploads/gallery/1vot-cau-long-victor-thruster-ryuga-cls-i-chinh-hang_1782961829.webp"]]},
  {"name":"Giày Yonex SHB 65Z3 Men","brand":"Yonex","category":2,"price":2600,"from":false,"link":"https://shopvnb.com/giay-cau-long-yonex-shb-65z3-men.html?active=13993","images":[["shb","https://cdn.shopvnb.com/uploads/san_pham/giay-cau-long-yonex-shb-65z3-men-trang-do-new-2022-2.webp"],["shb-detail","https://cdn.shopvnb.com/uploads/san_pham/giay-cau-long-yonex-shb-65z3-men-trang-do-new-2022-1.webp"]]},
  {"name":"Giày Victor A970NTD","brand":"Victor","category":2,"price":1400,"from":true,"link":"https://shopvnb.com/giay-cau-long-victor-a970ntd.html?cn=107","images":[["victor","https://cdn.shopvnb.com/uploads/gallery/giay-cau-long-victor-a970ntd-lt-trang-tim-chinh-hang_1787169276.webp"]]},
  {"name":"Ống cầu Hải Yến S70","brand":"Hải Yến","category":3,"price":295,"from":true,"link":"https://shopvnb.com/ong-cau-long-hai-yen-s70.html?cn=52","images":[["hai-yen","https://cdn.shopvnb.com/uploads/san_pham/ong-cau-long-hai-yen-s70-1.webp"]]},
  {"name":"Ống cầu Vina Star Đen","brand":"Vina Star","category":3,"price":175,"from":false,"link":"https://shopvnb.com/ong-cau-long-vina-star-den.html?cn=34","images":[["vina-star","https://cdn.shopvnb.com/uploads/gallery/ong-cau-long-vina-star-den_1755829933.webp"]]},
  {"name":"Quấn cán Yonex AC102EX · 3 cuộn","brand":"Yonex","category":4,"price":120,"from":true,"link":"https://shopvnb.com/quan-can-yonex-xin-ac-102-ex-3in1-.html?cn=27","images":[["ac102ex","https://cdn.shopvnb.com/uploads/san_pham/quan-can-yonex-xin-ac-102-ex-3in1--1.webp"]]},
  {"name":"Dây cước Yonex BG65","brand":"Yonex","category":4,"price":100,"from":true,"link":"https://shopvnb.com/day-cuoc-cang-vot-yonex-bg-65.html?cn=31","images":[["bg65","https://cdn.shopvnb.com/uploads/san_pham/day-cang-cuoc-vot-yonex-bg65-1.webp"]]},
  {"name":"Ống cầu Yonex AS40","brand":"Yonex","category":3,"price":1659,"from":false,"link":"https://shopvnb.com/ong-cau-long-yonex-as40.html?cn=81","images":[["as40","https://cdn.shopvnb.com/uploads/san_pham/ong-cau-long-yonex-as40-1.webp"]]},
  {"name":"Giày Li-Ning AYAT013-1","brand":"Li-Ning","category":2,"price":2590,"from":false,"link":"https://shopvnb.com/giay-cau-long-lining-ayat013-1.html","images":[["lining","https://cdn.shopvnb.com/uploads/gallery/giay-cau-long-lining-ayat013-1-trang-noi-dia-trung_1727221286.jpg"],["lining-detail","https://cdn.shopvnb.com/uploads/gallery/giay-cau-long-lining-ayat013-1-trang-noi-dia-trung-1_1727221291.jpg"]]},
  {"name":"Vợt Yonex Nanoflare 1000Z","brand":"Yonex","category":1,"price":4500,"from":false,"link":"https://shopvnb.com/vot-cau-long-yonex-nanoflare-1000z.html","images":[["nanoflare","https://cdn.shopvnb.com/uploads/gallery/vot-cau-long-yonex-nanoflare-1000z-chinh-hang_1724879837.webp"],["nanoflare-detail","https://cdn.shopvnb.com/uploads/gallery/vot-cau-long-yonex-nanoflare-1000z-xach-tay-2_1710292762.webp"]]}
];

const $ = selector => document.querySelector(selector);
const panel = $('#panel');
const content = $('#content');
const q = $('#q');
const brand = $('#brand');
const compact = window.matchMedia('(max-width:720px)');
function placeholder() { q.placeholder = compact.matches ? 'Tìm kiếm…' : 'Tìm kiếm sản phẩm, thương hiệu...'; }
compact.addEventListener('change', placeholder);
placeholder();
const sorter = $('#sorter');
const categories = ['Tất cả', 'Vợt cầu lông', 'Giày', 'Quả cầu', 'Phụ kiện'];
const vouchers = [{off:15, min:150}, {off:35, min:300}, {off:60, min:500}];
const saved = new Set();
const likes = new Set();
const lines = new Map();
let category = 0;
let favoritesOnly = false;
let followed = false;
let chosen = null;
let noticeTimer;

const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const cash = n => '₫' + (n * 1000).toLocaleString('vi-VN');
const money = (n, from=false) => `<span class="money"><small>${from ? 'Từ ' : ''}₫</small>${cash(n).slice(1)}</span>`;
const file = name => 'images/' + name + '.webp';
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[^a-z0-9]/g,'');
const best = (sum, savedOnly=false) => vouchers.findLast(v => sum >= v.min && (!savedOnly || saved.has(v.off)));

// S? ki?n error c?a ?nh c?n ???c b?t ? giai ?o?n capture.
document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.dataset.fallback) return;
  const name = img.dataset.fallback;
  delete img.dataset.fallback;
  img.className = name;
  img.src = file(name);
}, true);

function photo(i, n=0) {
  const p = products[i];
  const [name, url] = p.images[n];
  return `<span class="photo"><img data-fallback="${name}" referrerpolicy="no-referrer" alt="${p.name}" src="${url}"></span>`;
}

function show(kind, title, html) {
  panel.className = kind;
  $('#heading').textContent = title;
  content.innerHTML = html;
  content.scrollTop = 0;
  if (!panel.open) panel.showModal();
}

function notify(message) {
  clearTimeout(noticeTimer);
  document.querySelectorAll('.notice').forEach(el => el.textContent='');
  const box = $(panel.open ? 'dialog .notice' : 'body > .notice');
  box.textContent = message;
  noticeTimer = setTimeout(() => box.textContent='', 1750);
}

// Các banner chỉ đổi khi người xem bấm hoặc vuốt.
const slide = $('#slide');
const banners = [
  [slide.querySelector('img').src,'','SẴN SÀNG','LÊN SÂN','Vợt cầu lông từ <b>986.000₫</b>','Khám phá ngay',1],
  [$('.side.blue img').src,'blue','GIÀY','CẦU LÔNG','Chỉ từ <b>1.400.000₫</b>','Xem bộ sưu tập',2],
  [file('hero'),'green','VỢT MỚI','HỢP GU','Yonex · Victor · Li-Ning','Xem các mẫu vợt',1],
  [$('.side.gold img').src,'gold','KHO MÃ','GIẢM GIÁ','Ưu đãi đến <b>60.000₫</b>','Lưu mã ngay',0]
];
let banner = 0;
$('#dots').innerHTML = banners.map((_,i)=>`<button aria-label="Banner ${i+1}" aria-current="${i===0}" data-banner="${i}"></button>`).join('');

function switchBanner(index) {
  banner = (index + banners.length) % banners.length;
  const [src,theme,a,b,caption,cta,cat] = banners[banner];
  slide.className = 'feature ' + theme;
  slide.querySelector('img').src=src;
  slide.querySelector('.promo-copy').innerHTML=`<strong>${a}<br><em>${b}</em></strong><span>${caption}</span><span class="cta">${cta} ${icon('arrow')}</span>`;
  delete slide.dataset.action;
  delete slide.dataset.cat;
  if (cat) slide.dataset.cat=cat;
  else slide.dataset.action='coupons';
  document.querySelectorAll('#dots button').forEach((el,i)=>el.setAttribute('aria-current',i===banner));
}

let startX;
slide.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true});
slide.addEventListener('touchend',e=>{
  const shift = startX-e.changedTouches[0].clientX;
  if (Math.abs(shift)>40) {
    if(e.cancelable) e.preventDefault();
    switchBanner(banner+Math.sign(shift));
  }
},{passive:false});

// Giá Flash Sale minh họa trường hợp mua một sản phẩm và lưu mã tốt nhất.
let offers = [];
let lastDay;
function updateTimer() {
  const now = new Date();
  const seconds = 86399 - now.getHours()*3600 - now.getMinutes()*60 - now.getSeconds();
  $('#timer').innerHTML=[Math.floor(seconds/3600), Math.floor(seconds/60)%60, seconds%60]
    .map(n=>`<span>${String(n).padStart(2,'0')}</span>`).join('');
  if(lastDay!==now.toDateString()) {
    lastDay = now.toDateString();
    const featured = [11,3,5,2,4,6,1,10,9,0];
    const start = now.getDate() % 2 === 0 ? 0 : 4;
    offers = featured.slice(start).concat(featured.slice(0,start));
    $('#offers').innerHTML = offers.map(i=>dealCard(i)).join('');
    $('#offers').scrollLeft=0;
  }
}
function dealCard(i) {
  const {price,name}=products[i];
  const {off}=best(price);
  return `<button title="${name}" data-deal="${i}">${photo(i)}<span class="off">−${off}K</span>${money(price-off)}<span class="deal-label">GIÁ SAU MÃ</span></button>`;
}
function moveOffers() {
  const row = $('#offers');
  const {clientWidth,scrollWidth,scrollLeft} = row;
  row.scrollTo({left:scrollLeft+clientWidth>=scrollWidth-3 ? 0 : scrollLeft+clientWidth,behavior:'smooth'});
}
$('#offers').onscroll = e=>{
  const row = e.currentTarget;
  $('.more-deals').classList.toggle('restart',row.scrollLeft+row.clientWidth>=row.scrollWidth-3);
};

function likeButton(i) {
  const active=likes.has(i);
  return `<button class="like" data-like="${i}" aria-pressed="${active}" aria-label="${active?'Bỏ thích':'Yêu thích'} ${products[i].name}">${icon('heart')}</button>`;
}
function card(i) {
  const p = products[i], promo = best(p.price);
  return `<article class="card">
    <button class="product" data-product="${i}">${photo(i)}
      <span class="name">${p.name}</span>
      <span class="label">${promo?'Mã giảm '+promo.off+'K':p.brand}</span>
    </button>
    ${likeButton(i)}
    <div class="price-row">${money(p.price,p.from)}
      <button class="add" data-add="${i}" aria-label="Thêm ${p.name} vào giỏ">${icon('cart')}</button>
    </div>
  </article>`;
}

function render() {
  const term = norm(q.value.trim());
  const results = products.map((p,i)=>i).filter(i=>{
    const p = products[i];
    const type = ['', 'Vợt cầu lông', 'Giày cầu lông', 'Quả cầu lông Ống cầu lông', 'Phụ kiện cầu lông'][p.category];
    const text = norm(p.name + ' ' + type + ' ' + p.brand);
    return (!favoritesOnly || likes.has(i)) && (!category || p.category===category)
      && (!brand.value || p.brand===brand.value) && (text.includes(term) || norm(type.split(' ')[0]+p.brand).includes(term));
  });
  if(sorter.selectedIndex) {
    const direction = sorter.selectedIndex===1?1:-1;
    results.sort((a,b)=>direction*(products[a].price-products[b].price));
  }
  $('#listTitle').textContent = favoritesOnly ? 'Sản phẩm đã thích' :
    term ? `Kết quả cho “${q.value.trim()}” (${results.length})` :
    category || brand.value ? `${category ? categories[category] : 'Tất cả sản phẩm'} ${brand.value} (${results.length})` : 'Gợi ý hôm nay';
  $('#filters').innerHTML = categories.map((name,i)=>`<button data-filter="${i}" aria-pressed="${i===category}">${name}</button>`).join('');
  const message = favoritesOnly && !likes.size ? 'Chạm vào trái tim trên sản phẩm để lưu vào danh sách đã thích.' : 'Không tìm thấy sản phẩm phù hợp.';
  $('#items').innerHTML = results.map(card).join('') || `<div class="empty">${message}<button data-cat="0">Xem tất cả sản phẩm</button></div>`;
}

function browse({cat=0,query='',brand:brandName='',favorites=false}) {
  panel.close();
  favoritesOnly=favorites;
  category=Number(cat);
  brand.value=brandName;
  q.value=query;
  render();
  $('#list').scrollIntoView();
}
q.oninput=()=>{
  favoritesOnly=false;
  category=0;
  brand.value='';
  render();
  $('#list').scrollIntoView();
};
$('#searchForm').onsubmit=e=>{e.preventDefault();browse({query:q.value});q.blur()};
brand.onchange=sorter.onchange=render;

function details(index,deal=false) {
  const p=products[index];
  const discount=deal?best(p.price):null;
  chosen={index,n:1,size:0,discount};
  show('details',p.name,`
    <div class="detail-grid">
      <div>
        <button id="preview" data-action="zoom" aria-label="Phóng to ảnh">${photo(index)}</button>
        <div class="thumbnails">
          ${p.images.length>1?p.images.map((_,j)=>`<button data-thumb="${j}" aria-pressed="${j===0}">${photo(index,j)}</button>`).join(''):''}
        </div>
      </div>
      <div class="info">
        <div class="detail-title">${p.brand} ${likeButton(index)}</div>
        <div class="detail-price">${money(p.price,p.from)}</div>
        ${discount?`<p class="discount">Giá sau mã <b>${cash(p.price-discount.off)}</b><br><small>Mã giảm ${discount.off}K sẽ được lưu khi thêm vào giỏ. Mỗi đơn dùng một mã.</small></p>`:''}
        ${p.category===2 ? `<fieldset><legend>Cỡ giày EU</legend>
          ${[36,37,38,39,40,41,42,43,44].map(s=>`<button data-size="${s}" aria-pressed="false">${s}</button>`).join('')}
        </fieldset>`:''}
        <div class="quantity">Số lượng <span class="stepper"><button aria-label="Giảm số lượng" data-step="-1">−</button><span id="count">1</span><button aria-label="Tăng số lượng" data-step="1">+</button></span></div>
        <div class="actions"><button class="solid" data-action="confirm">${icon('cart')} Thêm vào giỏ hàng</button></div>
        <a href="${p.link}" target="_blank" rel="noopener">Xem thông số tại VNB ↗</a>
      </div>
    </div>`);
}
function add(index,size=0,n=1) {
  if(products[index].category===2 && !size) return details(index);
  const key=index+'-'+size;
  lines.set(key,{index,size,n:(lines.get(key)?.n||0)+n});
  panel.close();
  updateCartCount();
  notify('Đã thêm vào giỏ hàng');
}
function confirmProduct() {
  const {index,size,n,discount}=chosen;
  if(products[index].category===2 && !size) return notify('Vui lòng chọn cỡ giày EU');
  if(discount) saved.add(discount.off);
  add(index,size,n);
}
function updateCartCount(){
  $('#num').textContent=Array.from(lines.values()).reduce((s,row)=>s+row.n,0);
}
function cart() {
  let sum=0;
  const rows=Array.from(lines,([key,{index,size,n}])=>{
    const p=products[index];
    sum+=p.price*n;
    return `<div class="cart-row">
      ${photo(index)}<div><b>${p.name}</b>${size?'<small>Cỡ EU '+size+'</small>':''}
        <span class="stepper">
          <button aria-label="Giảm một" data-line="${key}" data-delta="-1">−</button><span>${n}</span>
          <button aria-label="Tăng một" data-line="${key}" data-delta="1">+</button>
        </span>
      </div>
      ${money(p.price*n)}
    </div>`;
  });
  const off=best(sum,true)?.off||0;
  show('bag','Giỏ hàng',sum ? `${rows.join('')}
    <div class="totals">
      <p>Tạm tính <span>${cash(sum)}</span></p>
      <p><button data-action="coupons">Chọn mã giảm giá ›</button><span>−${cash(off)}</span></p>
      <p>Tổng cộng ${money(sum-off)}</p>
      <small>Khi đặt mua, hãy gửi tên sản phẩm, số lượng và cỡ giày (nếu có).</small>
      ${$('.contact').outerHTML}
    </div>` : '<div class="empty">Giỏ hàng đang trống.<button data-cat="0">Chọn sản phẩm</button></div>');
}

function coupons() {
  show('vouchers','Kho voucher', vouchers.map(({off,min})=>`<section>
    ${icon('ticket')}<div><b>Giảm ${off}K</b><p>Cho đơn từ ${min}K</p></div>
    <button class="solid" data-save="${off}" ${saved.has(off)?'disabled>Đã lưu ✓':'>Lưu mã'}</button>
    </section>`).join('') + `<p>Giỏ hàng tự áp dụng một mã đã lưu có mức giảm cao nhất khi đủ điều kiện.</p>
    <div class="actions"><button class="outline" data-cat="0">Xem sản phẩm</button><button class="solid" data-action="bag">Giỏ hàng</button></div>`);
}

function account() {
  show('simple','Tài khoản khách',`
    <p>Các lựa chọn của bạn được giữ trong lần xem này.</p>
    <button data-action="favorites">Sản phẩm đã thích (${likes.size}) ›</button>
    <button data-action="coupons">Mã giảm giá đã lưu (${saved.size}) ›</button>
    <button data-action="bag">Giỏ hàng (${$('#num').textContent}) ›</button>
    <button data-action="follow">${followed?'✓ Đang theo dõi Shop':'+ Theo dõi Shop'}</button>`);
}
const questions = [
  ['Chọn cỡ giày ở đâu?', 'Mở sản phẩm giày, chọn cỡ EU từ 36 đến 44 rồi bấm “Thêm vào giỏ hàng”. Bạn có thể thêm nhiều cỡ của cùng một mẫu.','<button data-cat="2">Xem các mẫu giày ›</button>'],
  ['Làm sao để được giảm 60K?', 'Lưu mã giảm 60K và chọn sản phẩm có tổng giá trị từ 500.000₫. Giỏ hàng sẽ tự động chọn một mã có lợi nhất.', '<button data-action="coupons">Mở kho voucher ›</button>'],
  ['Xem ảnh và thông số ở đâu?', 'Bấm vào sản phẩm, sau đó bấm vào ảnh để phóng to. Liên kết “Xem thông số tại VNB” dẫn tới thông tin của đúng mẫu.', '<button data-cat="0">Xem sản phẩm ›</button>'],
  ['Tôi đặt hàng thế nào?', 'Gọi điện hoặc gửi email cho shop để xác nhận sản phẩm, số lượng và giá bán.', $('.contact').outerHTML]
];
function support(chat=false,answer=-1) {
  const response=answer<0?'':`<div class="reply"><b>${questions[answer][0]}</b><p>${questions[answer][1]}</p>${questions[answer][2]}</div>`;
  show(chat?'simple conversation':'simple',chat?'Chat với VL SON Badminton':'Trung tâm hỗ trợ',`
    <p>${chat?'Trả lời tự động · Chọn câu bạn muốn hỏi.':'Câu hỏi thường gặp'}</p>
    ${response}
    ${questions.map(([question],i)=>`<button data-answer="${i}">${question}</button>`).join('')}`);
}
const actions = {
  close:()=>panel.close(),
  follow:()=>{
    followed=!followed;
    document.querySelectorAll('[data-action="follow"]').forEach(b=>b.textContent=followed?'✓ Đang theo dõi Shop':'+ Theo dõi Shop');
    notify(followed?'Đã theo dõi VL SON Badminton':'Đã bỏ theo dõi');
  },
  news:()=>show('simple','Thông báo',`<button data-action="coupons">Có ${vouchers.length-saved.size} mã giảm giá chưa lưu. Xem kho voucher ›</button>
    <button data-action="deals">Xem giá sau mã của các sản phẩm Flash Sale ›</button>`),
  deals:()=>show('all-deals','Flash Sale',`<p>Giá khi mua một sản phẩm và áp dụng mã giảm tốt nhất. Danh sách gợi ý đổi lúc 0 giờ.</p><div>${offers.map(dealCard).join('')}</div>`),
  more:moveOffers,
  bag:cart,account,coupons,
  help:()=>support(),chat:()=>support(true),
  brands:()=>show('simple','Thương hiệu',Array.from(brand.options).map(option=>`<button data-brand="${option.value}">${option.textContent} ›</button>`).join('')),
  favorites:()=>browse({favorites:true}),
  confirm:confirmProduct,
  zoom:()=>{
    const large=panel.classList.toggle('expanded');
    $('#preview').setAttribute('aria-label',large?'Thu nhỏ ảnh':'Phóng to ảnh');
    content.scrollTop=0;
  }
};

document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  if (!el) return;
  const d=el.dataset;
  if ('cat' in d || 'query' in d || 'brand' in d) {
    event.preventDefault();
    browse(d);
  } else if(d.action) actions[d.action]();
  else if ('banner' in d) switchBanner(+d.banner);
  else if (d.turn) switchBanner(banner+Number(d.turn));
  else if ('deal' in d) details(+d.deal,true);
  else if ('product' in d) details(+d.product);
  else if ('add' in d) add(+d.add);
  else if ('like' in d) {
    const index=+d.like;
    if(likes.has(index)) likes.delete(index);
    else likes.add(index);
    document.querySelectorAll('[data-like="'+index+'"]').forEach(btn=>btn.outerHTML=likeButton(index));
    if(favoritesOnly) render();
    notify(likes.has(index)?'Đã lưu vào danh sách yêu thích':'Đã bỏ thích sản phẩm');
  } else if ('filter' in d) {
    category=+d.filter;
    q.value='';
    favoritesOnly=false;
    if(!category) brand.value='';
    render();
  } else if ('save' in d) {
    saved.add(+d.save);
    el.disabled=true;
    el.textContent='Đã lưu ✓';
  } else if ('size' in d) {
    chosen.size=Number(d.size);
    content.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',b===el));
  } else if ('step' in d) {
    chosen.n=Math.max(1,chosen.n+Number(d.step));
    $('#count').textContent=chosen.n;
  } else if ('thumb' in d) {
    $('#preview').innerHTML=photo(chosen.index,+d.thumb);
    content.querySelectorAll('[data-thumb]').forEach(b=>b.setAttribute('aria-pressed',b===el));
  } else if (d.line) {
    const line=lines.get(d.line);
    line.n+=Number(d.delta);
    if(!line.n) lines.delete(d.line);
    const y=content.scrollTop;
    updateCartCount();
    cart();
    content.scrollTop=y;
  } else if ('answer' in d) support(panel.classList.contains('conversation'),+d.answer);
});
panel.onclick=e=>{
  if(e.target!==panel) return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) panel.close();
};
updateTimer();
setInterval(updateTimer,1000);
render();
