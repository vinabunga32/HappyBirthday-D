document.addEventListener("DOMContentLoaded", function () {
    const bgMusic = document.getElementById('bg-music');

    // 0. Login Logic
    const loginBtn = document.querySelector("#loginBtn");
    const nameInput = document.querySelector("#nameInput");

    if (loginBtn && nameInput) {
        loginBtn.addEventListener("click", handleLogin);
        nameInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                handleLogin();
            }
        });

        // Remove error message and shake on input
        nameInput.addEventListener("input", function () {
            const errorText = document.querySelector("#errorText");
            if (errorText) errorText.style.opacity = "0";
            nameInput.classList.remove("shake");
        });
    }

    function handleLogin() {
        const correctName = "mochamad danu syarifudin";
        const input = document.querySelector("#nameInput").value.trim().toLowerCase();

        if (input === correctName) {
            // success effect
            document.body.classList.add("glow-success");

            // fade out login page
            const loginPage = document.querySelector("#loginPage");
            if (loginPage) {
                loginPage.style.transition = "opacity 0.6s ease";
                loginPage.style.opacity = "0";
            }

            setTimeout(() => {
                if (loginPage) loginPage.style.display = "none";

                // Phase 1: Show Gift Section
                const giftSection = document.querySelector("#giftSection");
                if (giftSection) {
                    giftSection.style.display = "flex";
                    giftSection.style.opacity = "0";
                    requestAnimationFrame(() => {
                        giftSection.style.transition = "opacity 0.8s ease";
                        giftSection.style.opacity = "1";
                        setTimeout(startMemorySequence, 600);
                    });
                }
            }, 800);
        } else {
            // show soft emotional message
            const errorText = document.querySelector("#errorText");
            if (errorText) {
                errorText.innerText = "i think it's not you";
                errorText.style.opacity = "1";
            }

            // shake animation
            const inputBox = document.querySelector("#nameInput");
            if (inputBox) {
                inputBox.classList.remove("shake");
                // Trigger reflow
                void inputBox.offsetWidth;
                inputBox.classList.add("shake");
            }
        }
    }

    // 1. Memory Loading and Gift Opening Logic
    // --- PHASE 1: MEMORY LOADING SEQUENCE ---
    function startMemorySequence() {
        const memoryText = document.getElementById("memoryText");
        const focusDot = document.getElementById("focusDot");
        const giftBoxContainer = document.getElementById("giftBoxContainer");
        const newGiftBox = document.getElementById("newGiftBox");
        const screenGlitch = document.getElementById("screenGlitch");

        if (!memoryText) return;
        memoryText.classList.add("glitch-text");
        if (screenGlitch) screenGlitch.style.display = "block";

        const messages = [
            "loading...",
            "checking something...",
            "today feels different",
            "...",
            "found something for you"
        ];

        let i = 0;
        function showNextMessage() {
            if (i < messages.length) {
                memoryText.style.opacity = "0";
                setTimeout(() => {
                    memoryText.textContent = messages[i];
                    memoryText.style.opacity = "1";

                    let delay = i === messages.length - 1 ? 2500 : 1800;
                    i++;
                    setTimeout(showNextMessage, delay);
                }, 800);
            } else {
                // End of messages, transition to Focus Dot
                memoryText.style.opacity = "0";
                const screenGlitch = document.getElementById("screenGlitch");
                if (screenGlitch) screenGlitch.style.display = "none";

                setTimeout(() => {
                    document.getElementById("memoryLoading").style.display = "none";
                    if (focusDot) {
                        focusDot.style.display = "block";
                        void focusDot.offsetWidth; // trigger reflow
                        focusDot.style.opacity = "1";
                        focusDot.style.transform = "translate(-50%, -50%) scale(1)";

                        // Transition dot to Gift Box
                        setTimeout(() => {
                            focusDot.style.transform = "translate(-50%, -50%) scale(0)";
                            focusDot.style.opacity = "0";

                            setTimeout(() => {
                                focusDot.style.display = "none";
                                if (giftBoxContainer && newGiftBox) {
                                    giftBoxContainer.style.display = "flex";
                                    // Trigger waving text
                                    const textWrapper = document.getElementById("giftTextWrapper");
                                    if (textWrapper) textWrapper.style.display = "block";

                                    const textStr = "coba kamu klik hadiah dibawah iniii yaa sayaanggg 💛";
                                    const typingElement = document.getElementById("typingText");
                                    if (typingElement) {
                                        let indexStr = 0;
                                        typingElement.textContent = "";
                                        typingElement.style.opacity = "1";

                                        function typeText() {
                                            if (indexStr < textStr.length) {
                                                typingElement.textContent += textStr.charAt(indexStr);
                                                indexStr++;
                                                setTimeout(typeText, 50);
                                            }
                                        }
                                        setTimeout(typeText, 600);
                                    }
                                    void giftBoxContainer.offsetWidth; // trigger reflow
                                    newGiftBox.style.opacity = "1";
                                    newGiftBox.style.transform = "scale(1)";
                                }
                            }, 800);
                        }, 1500);
                    }
                }, 800);
            }
        }

        showNextMessage();
    }

    // --- PHASE 2: GIFT BOX INTERACTION & LIGHT TRANSITION ---
    const newGiftBox = document.getElementById("newGiftBox");
    if (newGiftBox) {
        newGiftBox.onclick = () => {
            if (newGiftBox.classList.contains("open")) return;
            newGiftBox.classList.add("open");

            // Light emerges from box
            const lightGlow = document.getElementById("giftLightGlow");

            setTimeout(() => {
                if (lightGlow) {
                    lightGlow.style.opacity = "1";
                    lightGlow.style.transform = "translate(-50%, -50%) scale(10)";
                }

                // Fade out box slowly
                newGiftBox.style.opacity = "0";

                // Hide the text when gift box opens so it does not overlap with buttons
                const giftTextWrap = document.getElementById("giftTextWrapper");
                if (giftTextWrap) {
                    giftTextWrap.style.transition = "opacity 0.6s ease";
                    giftTextWrap.style.opacity = "0";
                }

                // SHOW CHOICES INSTEAD OF SCRAPBOOK
                setTimeout(() => {
                    const choices = document.getElementById("giftChoices");
                    if (choices) choices.classList.add("show");
                }, 1000);

            }, 600);
        };
    }

    // Gift Choices Buttons
    const btnMessage = document.getElementById("btnMessage");
    const btnScrapbook = document.getElementById("btnScrapbook");
    const closeMsgBtn = document.getElementById("closeMessageBtn");

    if (btnMessage) {
        btnMessage.onclick = () => {
            document.getElementById("giftSection").style.opacity = "0";
            setTimeout(() => {
                document.getElementById("giftSection").style.display = "none";
                const msgSec = document.getElementById("messageSection");
                msgSec.style.display = "flex";
                void msgSec.offsetWidth;
                msgSec.style.opacity = "1";
                if (bgMusic) { bgMusic.volume = 0.3; bgMusic.play().catch(e => { }); }

                // Typing effect for cinematic lines
                const cinematicLetter = document.getElementById("cinematicLetter");
                cinematicLetter.innerHTML = "";
                const msgLines = [
                    "aku ngga jago bikin kata kata",
                    "tapi...",
                    "Terimakasih sudah hadir disini",
                    "happy birthday"
                ];

                let lineIdx = 0;
                function typeLine() {
                    if (lineIdx < msgLines.length) {
                        const p = document.createElement("p");
                        p.className = "letter-line";
                        p.style.opacity = "1";
                        p.style.transform = "translateY(0)";
                        cinematicLetter.appendChild(p);

                        let charIx = 0;
                        const str = msgLines[lineIdx];
                        function typeChar() {
                            if (charIx < str.length) {
                                p.textContent += str[charIx];
                                charIx++;
                                setTimeout(typeChar, 60);
                            } else {
                                lineIdx++;
                                setTimeout(typeLine, 800);
                            }
                        }
                        typeChar();
                    } else {
                        setTimeout(() => {
                            if (closeMsgBtn) closeMsgBtn.style.opacity = "1";
                        }, 1000);
                    }
                }
                setTimeout(typeLine, 1000);
            }, 800);
        };
    }
    if (btnScrapbook) {
        btnScrapbook.onclick = () => {
            document.getElementById("giftSection").style.opacity = "0";
            setTimeout(() => {
                document.getElementById("giftSection").style.display = "none";
                const sbSection = document.getElementById("scrapbookSection");
                sbSection.style.display = "flex";
                sbSection.style.opacity = "0";

                // NEW ZOOM-IN STARTING STATE
                const scrapbookWrap = document.getElementById("scrapbook");
                if (scrapbookWrap) {
                    scrapbookWrap.style.transform = "scale(0.5) translateY(40px)";
                    scrapbookWrap.style.opacity = "0";
                    scrapbookWrap.style.transition = "transform 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1), opacity 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1)";
                }

                void sbSection.offsetWidth; // force reflow

                sbSection.style.transition = "opacity 0.6s ease";
                sbSection.style.opacity = "1";
                if (scrapbookWrap) {
                    scrapbookWrap.style.transform = "scale(1) translateY(0)";
                    scrapbookWrap.style.opacity = "1";
                }

                if (bgMusic) { bgMusic.volume = 0.3; bgMusic.play().catch(e => { }); }
                updateBook();

                // Trigger WhatsApp Notification
                setTimeout(() => {
                    const waNotif = document.getElementById("waNotif");
                    if (waNotif) waNotif.classList.add("show");
                }, 4000);
            }, 800);
        };
    }
    if (closeMsgBtn) {
        closeMsgBtn.onclick = () => {
            const msgSec = document.getElementById("messageSection");
            msgSec.style.opacity = "0";
            setTimeout(() => {
                msgSec.style.display = "none";
                const giftSec = document.getElementById("giftSection");
                giftSec.style.display = "flex";
                void giftSec.offsetWidth;
                giftSec.style.opacity = "1";
                closeMsgBtn.style.opacity = "0";
            }, 1000);
        };
    }

    let messageRevealed = false;
    function triggerMessageReveal() {
        if (messageRevealed) return;
        messageRevealed = true;

        const lines = document.querySelectorAll(".reveal-line");
        lines.forEach((line, index) => {
            setTimeout(() => {
                line.style.opacity = "1";
                line.style.transform = "scale(1)";
            }, index * 1200 + 800); // Wait a bit then 1.2s delay between lines
        });
    }


    // 3. 3D Scrapbook Navigation System
    let currentSheetIndex = 0;
    const sheets = document.querySelectorAll(".sheet");
    const totalSheets = sheets.length;
    const wrapper = document.getElementById("scrapbook");

    // Pre-calculate initial Z-indexes
    sheets.forEach((sheet, index) => {
        sheet.style.zIndex = totalSheets - index;
    });

    let visibilityTimers = {};

    function updateBook() {
        // Handle wrapper centering
        if (currentSheetIndex === 0) {
            wrapper.classList.add("closed");
        } else {
            wrapper.classList.remove("closed");
        }

        // Handle sheet flipping and visibility
        sheets.forEach((sheet, index) => {
            const isTopLeft = (index === currentSheetIndex - 1);
            const isTopRight = (index === currentSheetIndex);

            // Clear any pending hide timers for this sheet
            if (visibilityTimers[index]) {
                clearTimeout(visibilityTimers[index]);
            }

            // Immediately show if it's the active top-left or top-right
            if (isTopLeft || isTopRight) {
                sheet.classList.add("active-page");
            } else {
                // To prevent polaroid popping/disappearing early during the 1s flip animation,
                // we delay the hiding of inactive sheets by exactly 1000ms.
                visibilityTimers[index] = setTimeout(() => {
                    sheet.classList.remove("active-page");
                }, 1000);
            }

            if (index < currentSheetIndex) {
                // Flipped to Left Side
                sheet.classList.add("flipped");
                // Delay Z-Index update during swing to prevent ugly cutoff
                setTimeout(() => {
                    sheet.style.zIndex = index + 1;
                }, 400);
            } else {
                // Waiting on Right Side
                sheet.classList.remove("flipped");
                // Immediate Z-Index sync
                sheet.style.zIndex = totalSheets - index;
            }
        });

        // Trigger message reveal on page 1 flip
        if (currentSheetIndex >= 1) {
            triggerMessageReveal();
        }
    }

    function nextPage() {
        if (currentSheetIndex < totalSheets) {
            currentSheetIndex++;
            updateBook();
        }
    }

    function prevPage() {
        if (currentSheetIndex > 0) {
            currentSheetIndex--;
            updateBook();
        }
    }

    // 4. Click Anywhere Navigation
    const scrapbookSection = document.querySelector("#scrapbookSection");
    if (scrapbookSection) {
        scrapbookSection.addEventListener("click", function (e) {
            const screenWidth = window.innerWidth;
            if (e.clientX > screenWidth / 2) {
                nextPage();
            } else {
                prevPage();
            }
        });
    }

    // 5. Keyboard Navigation
    document.addEventListener("keydown", function (e) {
        const section = document.querySelector("#scrapbookSection");
        if (section && section.style.display === "flex") {
            if (e.keyCode === 37) { prevPage(); }
            else if (e.keyCode === 39) { nextPage(); }
        }
    });

    // --- MIDNIGHT LOGIN PAGE JS ---
    // Generate stars
    const starsContainer = document.getElementById("starsContainer");
    if (starsContainer) {
        for (let i = 0; i < 60; i++) {
            const star = document.createElement("div");
            star.className = "midnight-star";
            const size = 1 + Math.random() * 2.5;
            star.style.width = size + "px";
            star.style.height = size + "px";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.animationDuration = (2 + Math.random() * 4) + "s";
            star.style.animationDelay = (Math.random() * 5) + "s";
            star.style.opacity = 0.3 + Math.random() * 0.7;
            starsContainer.appendChild(star);
        }
    }

    // 3D Card Hover Effect Native
    const cardWrapper = document.getElementById("loginCardWrapper");
    const loginCard = document.querySelector(".midnight-glass");
    if (cardWrapper && loginCard) {
        cardWrapper.addEventListener("mousemove", (e) => {
            const rect = cardWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateY = (x / rect.width) * 15;
            const rotateX = -(y / rect.height) * 15;

            loginCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        cardWrapper.addEventListener("mouseleave", () => {
            loginCard.style.transform = `rotateX(0deg) rotateY(0deg)`;
        });
    }

    // --- SECTION 6: Slide Away Storytelling Logic ---
    const waNotif = document.getElementById("waNotif");
    const slideAwayGallery = document.getElementById("slideAwayGallery");
    const scrapbookSectionJS = document.getElementById("scrapbookSection");
    const slideAwayMusic = document.getElementById("slide-away-music");

    if (waNotif && slideAwayGallery) {
        waNotif.addEventListener("click", () => {
            waNotif.classList.remove("show");

            // Audio transition
            if (bgMusic) {
                // fade out current music
                let vol = bgMusic.volume;
                const fadeOut = setInterval(() => {
                    if (vol > 0.05) {
                        vol -= 0.05;
                        bgMusic.volume = vol;
                    } else {
                        clearInterval(fadeOut);
                        bgMusic.pause();
                        if (slideAwayMusic) {
                            slideAwayMusic.volume = 0;
                            slideAwayMusic.play().catch(e => console.log(e));
                            // fade in new music
                            let newVol = 0;
                            const fadeIn = setInterval(() => {
                                if (newVol < 0.5) {
                                    newVol += 0.05;
                                    slideAwayMusic.volume = newVol;
                                } else {
                                    clearInterval(fadeIn);
                                }
                            }, 200);
                        }
                    }
                }, 100);
            }

            if (scrapbookSectionJS) {
                scrapbookSectionJS.style.transition = "opacity 0.8s ease";
                scrapbookSectionJS.style.opacity = "0";
                setTimeout(() => {
                    scrapbookSectionJS.style.display = "none";
                    slideAwayGallery.style.display = "block";
                    slideAwayGallery.classList.remove("hidden");
                    slideAwayGallery.style.opacity = "0";
                    // force reflow
                    void slideAwayGallery.offsetWidth;
                    slideAwayGallery.style.transition = "opacity 1s ease";
                    slideAwayGallery.style.opacity = "1";
                }, 800);
            }
        });
    }

    // Intersection Observer for Storytelling Scenes
    const scenes = document.querySelectorAll(".scene");
    if (scenes.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.4
        };

        const sceneObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const scene = entry.target;

                    if (!scene.classList.contains("in-view")) {
                        scene.classList.add("in-view");

                        // Animate words
                        const words = scene.querySelectorAll(".word");
                        words.forEach((word, index) => {
                            setTimeout(() => {
                                word.classList.add("active-word");
                            }, 500 + (index * 300)); // Stagger sequence
                        });
                    }
                } else {
                    // Reset when leaving view to allow re-animation 
                    const scene = entry.target;
                    scene.classList.remove("in-view");
                    const words = scene.querySelectorAll(".word");
                    words.forEach(word => word.classList.remove("active-word"));
                }
            });
        }, observerOptions);

        scenes.forEach(scene => sceneObserver.observe(scene));
    }
});
