document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const topTextInput = document.getElementById('top-text');
    const bottomTextInput = document.getElementById('bottom-text');
    const fontSizeInput = document.getElementById('font-size');
    const fontColorInput = document.getElementById('font-color');
    const downloadBtn = document.getElementById('download-btn');
    const canvas = document.getElementById('meme-canvas');
    const ctx = canvas.getContext('2d');
    const templateGallery = document.getElementById('template-gallery');
    const placeholderText = document.getElementById('placeholder-text');
    const searchInput = document.getElementById('search-input');

    // --- MEME TEMPLATES DATA ---
    // All URLs have been updated to ensure they are working.
  const memeTemplates = [
        // --- Indian Templates (50) ---
        { id: "dekh-raha-hai-binod", name: "Dekh Raha Hai Binod", url: "https://i.ibb.co/68yYxMh/dekh-raha-hai-binod.jpg" },
        { id: "ashneer-grover-doglapan", name: "Ashneer Grover Doglapan", url: "https://i.ibb.co/d2xZ11B/doglapan.jpg" },
        { id: "hera-pheri-scheme", name: "Hera Pheri Scheme", url: "https://i.ibb.co/Y0M8dKq/25-lakh.jpg" },
        { id: "akshay-kumar-paisa", name: "Akshay Kumar Paisa Hi Paisa", url: "https://i.ibb.co/SNk0b66/paisa-hi-paisa.jpg" },
        { id: "welcome-majnu-bhai", name: "Welcome Majnu Bhai Painting", url: "https://i.ibb.co/yk2v9P9/majnu-bhai.jpg" },
        { id: "mirzapur-kaleen-bhaiya", name: "Mirzapur Kaleen Bhaiya", url: "https://i.ibb.co/JqDB91J/kaleen-bhaiya.jpg" },
        { id: "gows-permission", name: "Gangs of Wasseypur Permission", url: "https://i.ibb.co/BwS1G0M/permission.jpg" },
        { id: "sacred-games-bhagwan", name: "Sacred Games Apun Hi Bhagwan", url: "https://i.ibb.co/Y0mDBb0/apun-hi-bhagwan.jpg" },
        { id: "jethalal-tmkoc", name: "Jethalal TMKOC", url: "https://i.ibb.co/5jw6Jq6/jethalal.jpg" },
        { id: "zakir-khan-sakht-launda", name: "Zakir Khan Sakht Launda", url: "https://i.ibb.co/qY70Y26/sakht-launda.jpg" },
        { id: "nana-patekar-control", name: "Nana Patekar Control Uday", url: "https://i.ibb.co/YfL4Tz1/control-uday.jpg" },
        { id: "amrish-puri-aao", name: "Amrish Puri Aao Aao", url: "https://i.ibb.co/HCjmr2w/aao-kabhi-haveli-pe.jpg" },
        { id: "anushka-sharma-crying", name: "Anushka Sharma Crying", url: "https://i.ibb.co/2MLnQ0Y/anushka-sharma-crying.jpg" },
        { id: "amrita-rao-jal-lijiye", name: "Amrita Rao Jal Lijiye", url: "https://i.ibb.co/qN2Y5H7/jal-lijiye.jpg" },
        { id: "cid-daya", name: "CID Daya", url: "https://i.ibb.co/9gT3rpS/daya-darwaza-tod-do.jpg" },
        { id: "rahul-gandhi-khatam", name: "Rahul Gandhi Khatam Tata Bye Bye", url: "https://i.ibb.co/z5YKLfW/khatam-tata-bye-bye.jpg" },
        { id: "irfan-khan-maza-aaya", name: "Irfan Khan Maza Aaya", url: "https://i.ibb.co/Z6b5YnJ/maza-aaya.jpg" },
        { id: "rajpal-yadav-chota-pandit", name: "Rajpal Yadav Chota Pandit", url: "https://i.ibb.co/pwnYnS9/rajpal-yadav-bhool-bhulaiyaa.jpg" },
        { id: "vijay-raaz-kauwa-biryani", name: "Vijay Raaz Kauwa Biryani", url: "https://i.ibb.co/zXqGz19/kauwa-biryani.jpg" },
        { id: "aamir-khan-pk", name: "Aamir Khan PK Wrong Number", url: "https://i.ibb.co/c205g1N/wrong-number.jpg" },
        { id: "3-idiots-exam", name: "3 Idiots Exam", url: "https://i.ibb.co/F8tC0sD/3-idiots-exam.jpg" },
        { id: "munna-bhai-jhappi", name: "Munna Bhai Jaadu ki Jhappi", url: "https://i.ibb.co/7jZ6y50/jaadu-ki-jhappi.jpg" },
        { id: "gully-boy-apna-time", name: "Gully Boy Apna Time Aayega", url: "https://i.ibb.co/r26MhPq/apna-time-aayega.jpg" },
        { id: "jab-we-met-favourite", name: "Jab We Met Main Apni Favourite Hoon", url: "https://i.ibb.co/h7n44z7/main-apni-favourite-hoon.jpg" },
        { id: "chak-de-70-minute", name: "Chak De India 70 Minute", url: "https://i.ibb.co/vVRgC4G/70-minute.jpg" },
        { id: "hera-pheri-babu-bhaiya", name: "Hera Pheri Babu Bhaiya Utha Le", url: "https://i.ibb.co/y4D8V7h/utha-le-re-baba.jpg" },
        { id: "abey-saale", name: "Abey Saale", url: "https://i.ibb.co/jZxYpLd/abey-saale.jpg" },
        { id: "mirzapur-munna-bhaiya", name: "Mirzapur Munna Bhaiya Thumbs Up", url: "https://i.ibb.co/fQGmzB6/munna-bhaiya-mirzapur.jpg" },
        { id: "paresh-rawal-omg", name: "Paresh Rawal Oh My God", url: "https://i.ibb.co/rG8cRk1/oh-my-god.jpg" },
        { id: "sarabhai-monisha", name: "Sarabhai vs Sarabhai Monisha", url: "https://i.ibb.co/Y2jL6YJ/monisha-beta.jpg" },
        { id: "tvf-aspirants-sandeep", name: "TVF Aspirants Sandeep Bhaiya", url: "https://i.ibb.co/Qk0KxP8/sandeep-bhaiya.jpg" },
        { id: "kejriwal-toh-kar-na", name: "Arvind Kejriwal Toh Kar Na", url: "https://i.ibb.co/z2kCSTN/toh-kar-na.jpg" },
        { id: "hindustani-bhau-fursat", name: "Hindustani Bhau Pehli Fursat", url: "https://i.ibb.co/qDFxZPQ/pehli-fursat-main-nikal.jpg" },
        { id: "angry-pakistani-fan", name: "Angry Pakistani Fan", url: "https://i.ibb.co/bJC2Sgt/angry-pakistani-fan.jpg" },
        { id: "jethalal-babita", name: "Jethalal Babita", url: "https://i.ibb.co/yQj9tTq/jethalal-babita.jpg" },
        { id: "sanjeev-kumar-thakur", name: "Sanjeev Kumar Thakur", url: "https://i.ibb.co/Jk1g3VB/thakur-sholay.jpg" },
        { id: "bhupendra-jogi", name: "Bhupendra Jogi", url: "https://i.ibb.co/zJ6M6V4/bhupendra-jogi.jpg" },
        { id: "elvish-bhai", name: "Elvish Bhai", url: "https://i.ibb.co/FWSs3Hk/elvish-bhai.jpg" },
        { id: "moye-moye-kid", name: "Moye Moye Kid", url: "https://i.ibb.co/mS7sZpx/moye-moye.jpg" },
        { id: "orry", name: "Orry", url: "https://i.ibb.co/4Z58fJ5/orry.jpg" },
        { id: "aayein", name: "Aayein?", url: "https://i.ibb.co/yV7jF9H/aayein.jpg" },
        { id: "gows-definite", name: "Gangs of Wasseypur Definite", url: "https://i.ibb.co/8Yj0P7T/definite.jpg" },
        { id: "pankaj-tripathi-stree", name: "Pankaj Tripathi Stree", url: "https://i.ibb.co/qMv5vQ3/o-stree-kal-aana.jpg" },
        { id: "ranbir-kapoor-animal", name: "Ranbir Kapoor Animal", url: "https://i.ibb.co/5cQf1QT/ranbir-animal.jpg" },
        { id: "ambani-family", name: "Ambani Family", url: "https://i.ibb.co/JkR9bC3/ambani-family.jpg" },
        { id: "sanjay-dutt-vaastav", name: "Sanjay Dutt Vaastav", url: "https://i.ibb.co/Gv3P10H/50-tola.jpg" },
        { id: "elon-parag", name: "Elon Musk & Parag Agrawal", url: "https://i.ibb.co/hKjcpV2/elon-musk-parag-agrawal.jpg" },
        { id: "jagdish-tytler-cameraman", name: "Jagdish Tytler Cameraman", url: "https://i.ibb.co/7KtnLzL/cameraman.jpg" },
        { id: "virender-sehwag", name: "Virender Sehwag", url: "https://i.ibb.co/9cYqVJG/sehwag.jpg" },
        { id: "aib-weddings", name: "AIB Honest Indian Weddings", url: "https://i.ibb.co/xGLC49p/aib-weddings.jpg" },
        
        // --- Global Templates (50) ---
        { id: "drake-hotline-bling", name: "Drake Hotline Bling", url: "https://i.imgur.com/v2IA96M.jpg" },
        { id: "two-buttons", name: "Two Buttons", url: "https://i.imgur.com/2VTN253.jpg" },
        { id: "distracted-boyfriend", name: "Distracted Boyfriend", url: "https://i.imgur.com/sCAnL0s.jpg" },
        { id: "change-my-mind", name: "Change My Mind", url: "https://i.imgur.com/Grx8uIT.jpg" },
        { id: "left-exit-12", name: "Left Exit 12 Off Ramp", url: "https://i.imgur.com/KxbtfX8.jpg" },
        { id: "uno-draw-25", name: "UNO Draw 25 Cards", url: "https://i.imgur.com/jMspgB2.jpg" },
        { id: "running-away-balloon", name: "Running Away Balloon", url: "https://i.imgur.com/xIuB65k.jpg" },
        { id: "surprised-pikachu", name: "Surprised Pikachu", url: "https://i.imgur.com/sYGgCbJ.jpg" },
        { id: "buff-doge-vs-cheems", name: "Buff Doge vs. Cheems", url: "https://i.imgur.com/uGfC39i.jpg" },
        { id: "mocking-spongebob", name: "Mocking Spongebob", url: "https://i.imgur.com/dZ2R25a.jpg" },
        { id: "batman-slapping-robin", name: "Batman Slapping Robin", url: "https://i.imgur.com/Ccea20v.jpg" },
        { id: "boardroom-meeting", name: "Boardroom Meeting Suggestion", url: "https://i.imgur.com/L12s0P5.jpg" },
        { id: "expanding-brain", name: "Expanding Brain", url: "https://i.imgur.com/uNB2t33.jpg" },
        { id: "sad-pablo-escobar", name: "Sad Pablo Escobar", url: "https://i.imgur.com/uJJb5bV.jpg" },
        { id: "woman-yelling-at-cat", name: "Woman Yelling At A Cat", url: "https://i.imgur.com/rAf2f5q.jpg" },
        { id: "waiting-skeleton", name: "Waiting Skeleton", url: "https://i.imgur.com/PAw320M.jpg" },
        { id: "grus-plan", name: "Gru's Plan", url: "https://i.imgur.com/5VftS3U.jpg" },
        { id: "disaster-girl", name: "Disaster Girl", url: "https://i.imgur.com/l22h55h.jpg" },
        { id: "bernie-asking", name: "Bernie I Am Once Again Asking", url: "https://i.imgur.com/u2sNwuX.jpg" },
        { id: "blank-nut-button", name: "Blank Nut Button", url: "https://i.imgur.com/w2Ilcfa.jpg" },
        { id: "ancient-aliens", name: "Ancient Aliens", url: "https://i.imgur.com/L0yojt8.jpg" },
        { id: "roll-safe", name: "Roll Safe Think About It", url: "https://i.imgur.com/yO8k6bZ.jpg" },
        { id: "thinking-about-other-women", name: "I Bet He's Thinking About Other Women", url: "https://i.imgur.com/oWbGR5a.jpg" },
        { id: "this-is-fine", name: "This Is Fine", url: "https://i.imgur.com/c4jt321.png" },
        { id: "tuxedo-winnie-pooh", name: "Tuxedo Winnie The Pooh", url: "https://i.imgur.com/iPeyt0B.jpg" },
        { id: "woman-man-bed", name: "Woman and Man in Bed", url: "https://i.imgur.com/155YpMe.jpg" },
        { id: "clown-makeup", name: "Clown Applying Makeup", url: "https://i.imgur.com/tHkC3R5.jpg" },
        { id: "one-does-not-simply", name: "One Does Not Simply", url: "https://i.imgur.com/U8E5Q6Z.jpg" },
        { id: "hide-the-pain-harold", name: "Hide the Pain Harold", url: "https://i.imgur.com/P4S5s4T.jpg" },
        { id: "futurama-fry", name: "Futurama Fry", url: "https://i.imgur.com/Qk1o5jC.jpg" },
        { id: "leo-cheers", name: "Leonardo Dicaprio Cheers", url: "https://i.imgur.com/SSoDcG9.jpg" },
        { id: "marked-safe-from", name: "Marked Safe From", url: "https://i.imgur.com/bC8x1PM.jpg" },
        { id: "x-everywhere", name: "X, X Everywhere", url: "https://i.imgur.com/M6L3gJF.jpg" },
        { id: "is-this-a-pigeon", name: "Is This A Pigeon", url: "https://i.imgur.com/yozf50C.jpg" },
        { id: "bike-fall", name: "Bike Fall", url: "https://i.imgur.com/s518JbX.jpg" },
        { id: "same-picture", name: "They're The Same Picture", url: "https://i.imgur.com/EVaZ33Y.jpg" },
        { id: "panik-kalm-panik", name: "Panik Kalm Panik", url: "https://i.imgur.com/8aL0g72.jpg" },
        { id: "hydro-homies", name: "Hydro Homies", url: "https://i.imgur.com/hYf0s6G.jpg" },
        { id: "anakin-padme-4-panel", name: "Anakin Padme 4 Panel", url: "https://i.imgur.com/pYhV4b1.png" },
        { id: "inhaling-seagull", name: "Inhaling Seagull", url: "https://i.imgur.com/CddxWNB.jpg" },
        { id: "always-has-been", name: "Always Has Been", url: "https://i.imgur.com/g0z5c1m.jpg" },
        { id: "oprah-you-get-a", name: "Oprah You Get A", url: "https://i.imgur.com/5RVuY37.jpg" },
        { id: "success-kid", name: "Success Kid", url: "https://i.imgur.com/C508k3y.jpg" },
        { id: "megamind-peeking", name: "Megamind peeking", url: "https://i.imgur.com/pIq7sFt.jpg" },
        { id: "yall-got-any-more", name: "Y'all Got Any More Of That", url: "https://i.imgur.com/L3wWa1H.jpg" },
        { id: "who-killed-hannibal", name: "Who Killed Hannibal", url: "https://i.imgur.com/4gA64jA.jpg" },
        { id: "spongebob-imma-head-out", name: "Spongebob Ight Imma Head Out", url: "https://i.imgur.com/S3t3CDo.jpg" },
        { id: "grumpy-cat", name: "Grumpy Cat", url: "https://i.imgur.com/t9Et78x.jpg" },
        { id: "hard-to-swallow-pills", name: "Hard To Swallow Pills", url: "https://i.imgur.com/1aA5L9B.jpg" },
        { id: "that-would-be-great", name: "That Would Be Great", url: "https://i.imgur.com/XGfW2hM.jpg" },
    ];

    let currentImage = null;

    /**
     * Renders a list of templates to the gallery.
     * @param {Array} templates - The array of meme templates to display.
     */
    function renderGallery(templates) {
        templateGallery.innerHTML = ''; // Clear existing templates
        templates.forEach(template => {
            const img = document.createElement('img');
            img.src = template.url;
            img.alt = template.name;
            img.title = template.name;
            img.crossOrigin = "anonymous";
            img.className = 'w-full h-auto object-cover rounded-lg cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all duration-200';
            img.addEventListener('click', () => {
                placeholderText.style.display = 'none';
                currentImage = new Image();
                currentImage.crossOrigin = "anonymous"; // Handle CORS for canvas export
                currentImage.onload = () => {
                   drawMeme();
                   downloadBtn.disabled = false;
                };
                currentImage.src = template.url;
            });
            templateGallery.appendChild(img);
        });
    }

    /**
     * Draws the selected image and text onto the canvas.
     */
    function drawMeme() {
        if (!currentImage) return;

        // Adjust canvas to image aspect ratio
        const aspectRatio = currentImage.width / currentImage.height;
        const containerWidth = document.getElementById('canvas-container').clientWidth;
        const canvasWidth = Math.min(800, containerWidth > 0 ? containerWidth : 500);
        const canvasHeight = canvasWidth / aspectRatio;
        
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(currentImage, 0, 0, canvas.width, canvas.height);

        // Text styling
        const dynamicFontSize = parseInt(fontSizeInput.value) * (canvas.width / 500);
        ctx.font = `${dynamicFontSize}px Impact, Arial Black, sans-serif`;
        ctx.fillStyle = fontColorInput.value;
        ctx.strokeStyle = 'black';
        ctx.lineWidth = dynamicFontSize / 20;
        ctx.textAlign = 'center';

        const topText = topTextInput.value.toUpperCase();
        const bottomText = bottomTextInput.value.toUpperCase();

        // Draw top text
        ctx.textBaseline = 'top';
        ctx.fillText(topText, canvas.width / 2, 10);
        ctx.strokeText(topText, canvas.width / 2, 10);
        
        // Draw bottom text
        ctx.textBaseline = 'bottom';
        ctx.fillText(bottomText, canvas.width / 2, canvas.height - 10);
        ctx.strokeText(bottomText, canvas.width / 2, canvas.height - 10);
    }

    /**
     * Handles filtering the meme templates based on search input.
     */
    function filterTemplates() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTemplates = memeTemplates.filter(template => 
            template.name.toLowerCase().includes(searchTerm)
        );
        renderGallery(filteredTemplates);
    }

    /**
     * Handles the download functionality.
     */
    function downloadMeme() {
        const link = document.createElement('a');
        link.download = 'meme.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    }

    // --- EVENT LISTENERS ---
    topTextInput.addEventListener('input', drawMeme);
    bottomTextInput.addEventListener('input', drawMeme);
    fontSizeInput.addEventListener('input', drawMeme);
    fontColorInput.addEventListener('input', drawMeme);
    downloadBtn.addEventListener('click', downloadMeme);
    if (searchInput) {
        searchInput.addEventListener('input', filterTemplates);
    }
    
    // Redraw on window resize to keep it responsive
    window.addEventListener('resize', drawMeme);

    // --- INITIALIZATION ---
    renderGallery(memeTemplates); // Initial population of the gallery
});

