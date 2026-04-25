// تم إضافة مفتاح الـ API الخاص بك
const API_KEY = 'AIzaSyC86mQ8O79Rbc_xG2myL9236mdAz8iBDG8'; 

let player;

// 1. تحميل YouTube IFrame API (عشان نعمل المشغل المخفي)
function loadYouTubeAPI() {
    let tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    let firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// 2. الدالة دي بتشتغل تلقائي أول ما الـ API يحمل
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: '', // هنسيبه فاضي لحد ما اليوزر يبحث
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    console.log("المشغل المخفي جاهز");
}

// 3. دالة البحث باستخدام YouTube Data API
async function searchSong() {
    let query = document.getElementById("searchInput").value;
    if (!query) {
        alert("اكتب اسم الأغنية الأول!");
        return;
    }

    document.getElementById("status").innerText = "جاري البحث...";

    // رابط البحث في يوتيوب
    let searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&key=${API_KEY}`;

    try {
        let response = await fetch(searchUrl);
        let data = await response.json();

        if (data.items && data.items.length > 0) {
            // بناخد أول فيديو يظهر في البحث
            let videoId = data.items[0].id.videoId;
            let title = data.items[0].snippet.title;
            
            document.getElementById("status").innerText = `شغال دلوقتي: ${title}`;
            
            // تحميل الفيديو في المشغل المخفي وتشغيله
            player.loadVideoById(videoId);
        } else {
            document.getElementById("status").innerText = "مفيش نتائج للأغنية دي.";
        }
    } catch (error) {
        console.error("خطأ في البحث:", error);
        document.getElementById("status").innerText = "حصل مشكلة في البحث، اتأكد من اتصالك بالإنترنت أو صلاحية الـ API.";
    }
}

// 4. أزرار التحكم في الصوت
function playAudio() {
    if (player && player.playVideo) {
        player.playVideo();
        document.getElementById("status").innerText = "جاري التشغيل...";
    }
}

function pauseAudio() {
    if (player && player.pauseVideo) {
        player.pauseVideo();
        document.getElementById("status").innerText = "متوقف مؤقتاً ⏸️";
    }
}

// تشغيل تحميل سكربت يوتيوب أول ما الصفحة تفتح
loadYouTubeAPI();
