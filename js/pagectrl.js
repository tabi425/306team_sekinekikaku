document.addEventListener('DOMContentLoaded', function () {
    // ページトップへのスクロール処理
    const topJump = document.querySelector(".topButton");
    topJump.addEventListener("click", scroll_top);

    function scroll_top() {
        window.scroll({ top: 0, behavior: "smooth" });
    }

    // ページのスクロールを検知したら「TOPへ戻る」ボタンを表示させる
    document.addEventListener('scroll', () => {
        const topBtn = document.querySelector('.topContainer');

        if (window.scrollY > 200) {
            topBtn.classList.add('is-visible');
        } else {
            topBtn.classList.remove('is-visible');
        }
    });
});

// スクロールガイド
document.addEventListener("DOMContentLoaded", () => {
    const text = "SCROLL DOWN ";
    const repeatedText = text.repeat(2);
    const circleText = document.querySelector(".circle-text_01");
    const totalChars = repeatedText.length;
    const anglePerChar = 360 / totalChars;

    for (let i = 0; i < totalChars; i++) {
        const span = document.createElement("span");
        span.textContent = repeatedText[i];
        span.style.transform = `rotate(${i * anglePerChar}deg)`;
        circleText.appendChild(span);
    }
});

// ハンバーガーメニュー
let hamburger = document.querySelector("#hamburger");
let btn = document.querySelector(".toggleBtn");
let mask = document.querySelector("#mask");

btn.onclick = () => {
    hamburger.classList.toggle("open");
};

mask.onclick = () => {
    hamburger.classList.toggle("open");
};


// h2ふわっと表示
const titles = document.querySelectorAll('.ribbon');

// Intersection Observerを作る
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {          // 画面に入ったら
            entry.target.classList.add('show'); // showクラスを追加
            observer.unobserve(entry.target);   // 1回だけでOKなら解除
        }
    });
}, {
    threshold: 0.3 // 30%見えたら発火
});

// それぞれのh2に対して監視
titles.forEach(title => observer.observe(title));

