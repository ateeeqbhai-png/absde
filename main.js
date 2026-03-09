// Timeline content data
const timelineData = [
    {
        title: "کعبہ کی تعمیر",
        desc: "حضرت ابراہیم علیہ السلام اور ان کے فرزند حضرت اسماعیل علیہ السلام نے اللہ تعالیٰ کے حکم سے بیت اللہ کی بنیادیں اٹھائیں۔ یہ وہ مبارک مقام ہے جو اب پوری دنیا کے مسلمانوں کا قبلہ ہے۔ اس کی تعمیر کے دوران اسماعیل علیہ السلام پتھر لاتے تھے اور ابراہیم علیہ السلام دیواریں بناتے تھے۔",
        img: "kaaba.png"
    },
    {
        title: "زمزم کا واقعہ",
        desc: "جب حضرت بی بی ہاجرہ علیہا السلام ننھے اسماعیل علیہ السلام کے لیے پانی کی تلاش میں صفا و مروہ کے درمیان دوڑیں، تو اللہ کے حکم سے ایک فرشتہ (جبرئیل علیہ السلام) آیا اور اسماعیل علیہ السلام کی ایڑیوں کے رگڑنے والی جگہ سے پانی کا بابرکت چشمہ ابل پڑا۔",
        img: "zamzam.png"
    },
    {
        title: "زمزم کی دوبارہ کھدائی",
        desc: "زمزم کا کنواں صدیوں تک بند رہا یہاں تک کہ حضرت عبدالمطلب (نبی کریم ﷺ کے دادا) کو خوابوں کے ذریعے اس کی جگہ بتائی گئی۔ انہوں نے مشقت سے اسے دوبارہ کھود کر مکہ کے حاجیوں کے لیے میسر کیا۔",
        img: "zamzam.png"
    },
    {
        title: "واقعہ فیل",
        desc: "یمن کے گورنر ابرہہ نے ہاتھیوں کے لشکر کے ساتھ کعبہ ڈھانے کا ارادہ کیا، مگر اللہ تعالیٰ نے ابابیلوں کے ذریعے کنکریوں کی بارش کر کے پورے لشکر کو نیست و نابود کر دیا۔ اسی سال نبی کریم ﷺ کی ولادت ہوئی۔",
        img: "elephant.png"
    },
    {
        title: "نبی کریم ﷺ کی ولادت",
        desc: "پوری کائنات کے لیے رحمت بن کر آنے والے حضرت محمد ﷺ کی ولادتِ باسعادت مکہ میں ہوئی۔ یہ وہ تاریخی لمحہ تھا جس نے انسانیت کی سمت بدل دی۔ آپ ﷺ کی ولادت کے ساتھ ہی ایوانِ کسریٰ لرز اٹھا اور دنیا بھر کے بت اوندھے گر گئے۔",
        img: "prophetic_light.png"
    },
    {
        title: "بچپن اور حلیمہ سعدیہ",
        desc: "عرب کے رواج کے مطابق آپ ﷺ کو بنو سعد کی دایہ حضرت حلیمہ سعدیہ کے سپرد کیا گیا۔ وہاں آپ ﷺ کی موجودگی سے حلیمہ کے گھر اور بستی میں غیر معمولی برکتیں نازل ہوئیں۔",
        img: "mecca_hero_bg.png"
    },
    {
        title: "جوانی اور تجارت",
        desc: "نبی کریم ﷺ نے جوانی میں اپنی دیانت، امانت اور سچائی سے پورے مکہ کے لوگوں کے دل جیت لیے۔ شام کے تجارتی اسفار کے دوران آپ ﷺ کی دیانت اور برکت نے حضرت خدیجہ رضی اللہ عنہا کو بہت متاثر کیا۔",
        img: "mecca_hero_bg.png"
    },
    {
        title: "پہلی وحی (غارِ حرا)",
        desc: "ایک مبارک رات جب آپ ﷺ غارِ حرا میں عبادت میں مصروف تھے، جبرئیل علیہ السلام تشریف لائے اور سورہ علق کی پہلی آیات پڑھیں: 'پڑھ اپنے رب کے نام سے جس نے پیدا کیا'۔ یہ نبوت کا باقاعدہ آغاز تھا۔",
        img: "prophetic_light.png"
    },
    {
        title: "مکہ میں دعوتِ اسلام",
        desc: "آپ ﷺ نے پہلے خفیہ طور پر اور پھر اعلانیہ مکہ کے لوگوں کو اللہ کی توحید کی دعوت دی، جس کی وجہ سے اہل مکہ میں مخالفت شروع ہوئی اور مسلمانوں پر ظلم و ستم کا پہاڑ ٹوٹ پڑا۔",
        img: "mecca_hero_bg.png"
    },
    {
        title: "مکہ سے مدینہ کی ہجرت",
        desc: "جب مکہ کے کفار نے مظالم کی انتہا کر دی، تو اللہ کے حکم سے مسلمانوں نے مدینہ منورہ کی طرف ہجرت کی۔ آپ ﷺ نے حضرت ابوبکر الصدیق رضی اللہ عنہ کے ساتھ غارِ ثور میں قیام فرمایا اور پھر بحفاظت مدینہ پہنچے جہاں مسلمانوں نے آپ ﷺ کا والہانہ استقبال کیا۔",
        img: "hijrah_map_bg_parchment.png"
    }
];

// Modal functionality
const modal = document.getElementById("infoModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

function openModal(index) {
    const data = timelineData[index];
    modalImg.src = data.img;
    modalTitle.innerText = data.title;
    modalDesc.innerText = data.desc;
    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// Close modal if user clicks outside of modal content
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Scroll animation for timeline items
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// Smooth scroll implementation fix for browsers
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
