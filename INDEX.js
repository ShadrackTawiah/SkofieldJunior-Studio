
        // Data Repository mapping Business Context safely into dynamic templates 
        const SkofieldData = {
            name: "Shadrack Tawiah",
            title: "Computer Science Scholar & Developer",
            institution: "Accra Technical University",
            location: "Accra, Ghana",
            phone: "053 741 8840",
            address: "561 Barnes Road, Accra, Ghana",
            services: ["Website development", "Hardware repairs", "Video Editing", "Graphic design"]
        };

        let currentSpreadIndex = 0; 
        let currentViewMode = 'spread'; // 'spread' | 'scroll'

        // SPREAD BUNDLES REPLICATING TRUE MULTI-PAGE MAGAZINE BREAKDOWN
        const spreadDataContent = [
            // Spread Bundle 1 (Pages 1 & 2 - Managed in initial DOM state above)
            {
  leftHTML: `
    <div class="page-number">01</div>



    <div class="hero-title-group" 
         style="position:relative; z-index:2;">

        <img
            src="./image/logo.png"
            alt="Skofield Logo"
            class="hero-logo"
            style="
                width:200px;
                height:auto;
                object-fit:contain;
                background:transparent;
                mix-blend-mode:multiply;
                animation: logoFloat 3s ease-in-out infinite;
                transition:0.5s ease;
            "
        >


        <p class="hero-subtitle">
            Photography Portfolio
        </p>
    </div>



    <div class="image-container-placeholder" 
         style="
            width:500px;
            height:500px;
            margin:40px auto;
            position:relative;
            overflow:hidden;
            border-radius:0px;
            animation:imageReveal 1.5s ease;
         ">


        <img 
            src="./image/Skofield.png"
            alt="SKOFIELD Photography"
            style="
                width:200%;
                height:200%;
                object-fit:contain;
                transition:transform 0.6s ease;
                animation:imageZoom 5s infinite alternate;
            "
        >


        <div style="
            position:absolute;
            bottom:15px;
            left:15px;
            font-family:var(--font-mono);
            font-size:0.75rem;
            color:white;
            background:rgba(0,0,0,0.6);
            padding:8px 15px;
            letter-spacing:2px;
        ">
            SKOFIELD PHOTOGRAPHY
        </div>

    </div>



    <div style="
        margin-top:25px;
        font-family:var(--font-mono);
        font-size:0.8rem;
        line-height:1.8;
        text-transform:uppercase;
    ">

        <strong>INDEX OF OFFERINGS</strong>

        <br><br>

        • Portrait Photography
        <br>
        • Event Coverage
        <br>
        • Brand Photography
        <br>
        • Product Photography
        <br>
        • Creative Visual Storytelling

    </div>



    <div style="
        margin-top:30px;
        display:flex;
        justify-content:space-between;
        font-size:0.75rem;
        font-family:var(--font-mono);
    ">
        <div>Accra, Ghana</div>
        <div>Est. 2026</div>
    </div>
`,
                rightHTML: `
                    <div class="page-number">02</div>
                    <div>
                        <h2 style="font-size: 2rem; font-weight: 900; text-transform: uppercase; letter-spacing: -1px;">Index of Offerings</h2>
                        <p style="font-size: 0.85rem; color: var(--muted-gray); margin-top: 5px;">Click to skip to project chapters</p>
                        <ul class="toc-list">
                            <li class="toc-item" onclick="jumpToChapter(1)">
                                <span class="toc-item-title">01 / Profile & Specialization</span><span class="toc-item-dots"></span><span class="toc-item-page">P. 03</span>
                            </li>
                            <li class="toc-item" onclick="jumpToChapter(1)">
                                <span class="toc-item-title">02 / Dynamic Pricing Engine</span><span class="toc-item-dots"></span><span class="toc-item-page">P. 04</span>
                            </li>
                            <li class="toc-item" onclick="jumpToChapter(2)">
                                <span class="toc-item-title">03 / Core Systems Gallery</span><span class="toc-item-dots"></span><span class="toc-item-page">P. 05</span>
                            </li>
                            <li class="toc-item" onclick="jumpToChapter(2)">
                                <span class="toc-item-title">04 / Instant Communication Sim</span><span class="toc-item-dots"></span><span class="toc-item-page">P. 06</span>
                            </li>
                        </ul>
                    </div>
                    <div style="background: var(--light-gray); padding: 20px; border-top: 4px solid var(--dark-charcoal); margin-top: 40px;">
                        <p style="font-family: var(--font-serif); font-size: 1.05rem; font-style: italic; line-height: 1.5;">"Combining technical problem-solving with creative storytelling to build engaging and user-focused digital experiences." [cite: 3]</p>
                    </div>
                    <div class="image-container-placeholder" 
         style="
            width:500px;
            height:500px;
            margin:40px auto;
            position:relative;
            overflow:hidden;
            border-radius:0px;
            animation:imageReveal 1.5s ease;
         ">


        <img 
            src="./image/Skofield.png"
            alt="SKOFIELD Photography"
            style="
                width:200%;
                height:200%;
                object-fit:contain;
                transition:transform 0.6s ease;
                animation:imageZoom 5s infinite alternate;
            "
        >


        <div style="
            position:absolute;
            bottom:15px;
            left:15px;
            font-family:var(--font-mono);
            font-size:0.75rem;
            color:white;
            background:rgba(0,0,0,0.6);
            padding:8px 15px;
            letter-spacing:2px;
        ">
            SKOFIELD PHOTOGRAPHY
        </div>

    </div>
                `
            },
            // Spread Bundle 2 (Pages 3 & 4 - Profile Description & Calculator Engine)
            {
                leftPageNum: "03",
                rightPageNum: "04",
                leftHTML: `
                    <div class="page-number">03</div>
                    <h3 style="font-family: var(--font-mono); font-size: 0.85rem; text-transform: uppercase; color: var(--primary-yellow); background: black; display:inline-block; padding: 2px 8px;">01 // Bio Summary</h3>
                  
                    <div class="image-container-placeholder" 
         style="
            width:500px;
            height:500px;
            margin:40px auto;
            position:relative;
            overflow:hidden;
            border-radius:0px;
            animation:imageReveal 1.5s ease;
         ">


        <img 
            src="./image/Skofield.png"
            alt="SKOFIELD Photography"
            style="
                width:200%;
                height:200%;
                object-fit:contain;
                transition:transform 0.6s ease;
                animation:imageZoom 5s infinite alternate;
            "
        >


        <div style="
            position:absolute;
            bottom:15px;
            left:15px;
            font-family:var(--font-mono);
            font-size:0.75rem;
            color:white;
            background:rgba(0,0,0,0.6);
            padding:8px 15px;
            letter-spacing:2px;
        ">
            SKOFIELD PHOTOGRAPHY
        </div>

    </div>

                    <p style="font-size: 0.9rem; line-height: 1.6; color: var(--muted-gray);">
                        Skofield (Shadrack Tawiah) is a Computer Science student at Accra Technical University, based in Accra, Ghana. He is the Co-Founder of G-TECH, where he contributes to developing innovative digital solutions and creative technology projects[cite: 2].
                    </p>
                    <div class="editorial-grid-2x2">
                        <div style="background: var(--light-gray); padding: 15px;">
                            <strong style="font-size: 1.2rem; font-family: var(--font-mono);">HTML/CSS</strong>
                            <p style="font-size: 0.7rem; text-transform: uppercase; margin-top: 5px;">Advanced Architecture [cite: 3]</p>
                        </div>
                        <div style="background: var(--dark-charcoal); color: var(--pure-white); padding: 15px;">
                            <strong style="font-size: 1.2rem; font-family: var(--font-mono); color: var(--primary-yellow);">PYTHON</strong>
                            <p style="font-size: 0.7rem; text-transform: uppercase; margin-top: 5px;">Software Engineering [cite: 3]</p>
                        </div>
                    </div>
                `,
                rightHTML: `
                    <div class="page-number">04</div>
                    <h3 style="font-family: var(--font-mono); font-size: 0.85rem; text-transform: uppercase; font-weight: bold;">02 // Project Engine Matrix</h3>
                 
    <div class="image-container-placeholder" 
         style="
            width:500px;
            height:500px;
            margin:40px auto;
            position:relative;
            overflow:hidden;
            border-radius:0px;
            animation:imageReveal 1.5s ease;
         ">


        <img 
            src="./image/Skofield.png"
            alt="SKOFIELD Photography"
            style="
                width:200%;
                height:200%;
                object-fit:contain;
                transition:transform 0.6s ease;
                animation:imageZoom 5s infinite alternate;
            "
        >


        <div style="
            position:absolute;
            bottom:15px;
            left:15px;
            font-family:var(--font-mono);
            font-size:0.75rem;
            color:white;
            background:rgba(0,0,0,0.6);
            padding:8px 15px;
            letter-spacing:2px;
        ">
            SKOFIELD PHOTOGRAPHY
        </div>

    </div>

                    
                    <div class="estimator-card">
                        <div class="slider-group">
                            <label for="slideWeb">Web System Sophistication</label>
                            <input type="range" id="slideWeb" class="modern-slider" min="1" max="5" value="2" oninput="calculateProjectCost()">
                        </div>
                        <div class="slider-group">
                            <label for="slideMedia">Media & Video Frame Volume [cite: 3]</label>
                            <input type="range" id="slideMedia" class="modern-slider" min="0" max="10" value="3" oninput="calculateProjectCost()">
                        </div>
                        <div class="estimation-total">
                            <span style="font-size: 0.8rem; text-transform: uppercase; color: var(--muted-gray);">Estimated Value:</span>
                            <span id="costOutput">GHS 2,400</span>
                        </div>
                    </div>
                `
            },
            // Spread Bundle 3 (Pages 5 & 6 - Gallery System & Chatbot Sim)
            {
                leftPageNum: "05",
                rightPageNum: "06",
                leftHTML: `
                
                    <div class="page-number">05</div>

                    <h3 style="font-family: var(--font-mono); font-size: 0.85rem; text-transform: uppercase; font-weight: bold; margin-bottom: 20px;">03 // Core Capability Matrix</h3>

    <div class="image-container-placeholder" 
         style="
            width:500px;
            height:500px;
            margin:40px auto;
            position:relative;
            overflow:hidden;
            border-radius:0px;
            animation:imageReveal 1.5s ease;
         ">


        <img 
            src="./image/Skofield.png"
            alt="SKOFIELD Photography"
            style="
                width:200%;
                height:200%;
                object-fit:contain;
                transition:transform 0.6s ease;
                animation:imageZoom 5s infinite alternate;
            "
        >


        <div style="
            position:absolute;
            bottom:15px;
            left:15px;
            font-family:var(--font-mono);
            font-size:0.75rem;
            color:white;
            background:rgba(0,0,0,0.6);
            padding:8px 15px;
            letter-spacing:2px;
        ">
            SKOFIELD PHOTOGRAPHY
        </div>

    </div>

                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        <div style="border-bottom: 1px solid rgba(0,0,0,0.1); padding-bottom: 8px;">
                            <strong>Website Development [cite: 3]</strong>
                            <p style="font-size: 0.75rem; color: var(--muted-gray);">Tailored high-performance responsive structural design[cite: 3, 4].</p>
                        </div>
                        <div style="border-bottom: 1px solid rgba(0,0,0,0.1); padding-bottom: 8px;">
                            <strong>Video Editing & Production [cite: 3, 4]</strong>
                            <p style="font-size: 0.75rem; color: var(--muted-gray);">Dynamic storytelling with clean pacing and transitions[cite: 3].</p>
                        </div>
                        <div style="border-bottom: 1px solid rgba(0,0,0,0.1); padding-bottom: 8px;">
                            <strong>Hardware Repairs & Support [cite: 5]</strong>
                            <p style="font-size: 0.75rem; color: var(--muted-gray);">Systems assembly, diagnostics, and component configurations[cite: 5].</p>
                        </div>
                    </div>
                `,
                rightHTML: `

                
                    <div class="page-number">06</div>
                    <h3 style="font-family: var(--font-mono); font-size: 0.85rem; text-transform: uppercase; font-weight: bold;">04 // Terminal Onboarding</h3>
                    
    <div class="image-container-placeholder" 
         style="
            width:500px;
            height:500px;
            margin:40px auto;
            position:relative;
            overflow:hidden;
            border-radius:0px;
            animation:imageReveal 1.5s ease;
         ">


        <img 
            src="./image/Skofield.png"
            alt="SKOFIELD Photography"
            style="
                width:200%;
                height:200%;
                object-fit:contain;
                transition:transform 0.6s ease;
                animation:imageZoom 5s infinite alternate;
            "
        >


        <div style="
            position:absolute;
            bottom:15px;
            left:15px;
            font-family:var(--font-mono);
            font-size:0.75rem;
            color:white;
            background:rgba(0,0,0,0.6);
            padding:8px 15px;
            letter-spacing:2px;
        ">
            SKOFIELD PHOTOGRAPHY
        </div>

    </div>

                    <div class="chat-widget-box">
                        <div class="chat-history" id="chatEngineHistory">
                            <div class="chat-msg bot">Hello! I'm Skofield's automated assistant. What service pipeline are you exploring today? </div>
                        </div>
                        <div class="chat-options-pane" id="chatEngineOptions">
                            <button class="chat-opt-btn" onclick="triggerChatResponse('web')">Web Dev</button>
                            <button class="chat-opt-btn" onclick="triggerChatResponse('video')">Video Production</button>
                            <button class="chat-opt-btn" onclick="triggerChatResponse('repair')">Hardware Repair</button>
                        </div>
                    </div>
                `
                
            },
            // Spread Bundle 4 (Pages 07 & 08)
{
    leftHTML: `
        <div class="page-number">07</div>
        <h2>Portfolio </h2>
       <div class="image-container-placeholder"
style="
width:500px;
height:500px;
margin:40px auto;
position:relative;
overflow:hidden;
border-radius:20px;
animation:imageReveal 1.5s ease;
box-shadow:0 20px 50px rgba(0,0,0,.25);
cursor:pointer;
">

    <!-- Image -->
    <img
        src="./image/Skofield.png"
        alt="SKOFIELD Photography"
        style="
        width:100%;
        height:100%;
        object-fit:cover;
        transition:1s;
        animation:imageZoom 8s infinite alternate;
        "
    >

    <!-- Dark Gradient -->
    <div style="
    position:absolute;
    inset:0;
    background:linear-gradient(to top,
    rgba(0,0,0,.9),
    rgba(0,0,0,.2),
    transparent);
    ">
    </div>

    <!-- Badge -->
    <div style="
    position:absolute;
    top:20px;
    left:20px;
    background:#f47e2a;;
    color:#000;
    padding:8px 18px;
    border-radius:50px;
    font-weight:bold;
    font-size:13px;
    animation:floatBadge 3s infinite;
    ">
        <i class="bi bi-camera-fill"></i>
        Professional Photographer
    </div>

    <!-- Content -->
    <div style="
    position:absolute;
    left:30px;
    bottom:30px;
    color:white;
    max-width:80%;
    animation:fadeUp 1.2s ease;
    ">

        <h2 style="
        font-size:34px;
        font-weight:900;
        margin-bottom:10px;
        letter-spacing:2px;
        ">
            SKOFIELD
        </h2>

        <h4 style="
        color:#f47e2a;
        margin-bottom:15px;
        font-weight:600;
        ">
            Photography & Visual Storytelling
        </h4>

        <!-- Buttons -->
        <div style="
        display:flex;
        gap:15px;
        flex-wrap:wrap;
        ">
            <a href="#contact" onclick="openSpread(6)"
            style="
            background:transparent;
            border:2px solid white;
            color:white;
            text-decoration:none;
            padding:12px 24px;
            border-radius:50px;
            transition:.4s;
            ">
                <i class="bi bi-envelope-fill" onclick="openSpread(7)"></i>
                Contact
            </a>

        </div>

        <!-- Social Icons -->
        <div style="
        margin-top:25px;
        display:flex;
        gap:18px;
        font-size:24px;
        ">

            <i class="bi bi-facebook"></i>
            <i class="bi bi-instagram"></i>
            <i class="bi bi-whatsapp"></i>
            <i class="bi bi-youtube"></i>

        </div>

    </div>

</div>
        <p>A collection of modern web projects developed by Skofield.</p>
    `,
    rightHTML: `
        <div class="page-number">08</div>
        <h2>Featured Project</h2>
        <div class="image-container-placeholder"
style="
width:500px;
height:500px;
margin:40px auto;
position:relative;
overflow:hidden;
border-radius:20px;
animation:imageReveal 1.5s ease;
box-shadow:0 20px 50px rgba(0,0,0,.25);
cursor:pointer;
">

    <!-- Image -->
    <img
        src="./image/Skofield.png"
        alt="SKOFIELD Photography"
        style="
        width:100%;
        height:100%;
        object-fit:cover;
        transition:1s;
        animation:imageZoom 8s infinite alternate;
        "
    >

    <!-- Dark Gradient -->
    <div style="
    position:absolute;
    inset:0;
    background:linear-gradient(to top,
    rgba(0,0,0,.9),
    rgba(0,0,0,.2),
    transparent);
    ">
    </div>

    <!-- Badge -->
    <div style="
    position:absolute;
    top:20px;
    left:20px;
    background:#f47e2a;
    color:#000;
    padding:8px 18px;
    border-radius:50px;
    font-weight:bold;
    font-size:13px;
    animation:floatBadge 3s infinite;
    ">
        <i class="bi bi-camera-fill"></i>
        Professional Photographer
    </div>

    <!-- Content -->
    <div style="
    position:absolute;
    left:30px;
    bottom:30px;
    color:white;
    max-width:80%;
    animation:fadeUp 1.2s ease;
    ">

        <h2 style="
        font-size:34px;
        font-weight:900;
        margin-bottom:10px;
        letter-spacing:2px;
        ">
            SKOFIELD
        </h2>

        <h4 style="
        color:#f47e2a;
        margin-bottom:15px;
        font-weight:600;
        ">
            Photography & Visual Storytelling
        </h4>

        <p style="
        font-size:15px;
        line-height:1.8;
        color:#ddd;
        margin-bottom:25px;
        ">
            Capturing timeless moments with creativity,
            elegance and cinematic storytelling.
            From portraits and weddings to branding,
            events and commercial photography,
            every image tells a powerful story.
        </p>

        <!-- Buttons -->
        <div style="
        display:flex;
        gap:15px;
        flex-wrap:wrap;
        ">


            <a href="#contact" onclick="openSpread(6)"
            style="
            background:transparent;
            border:2px solid white;
            color:white;
            text-decoration:none;
            padding:12px 24px;
            border-radius:50px;
            transition:.4s;
            ">
                <i class="bi bi-envelope-fill"></i>
                Contact
            </a>

        </div>

        <!-- Social Icons -->
        <div style="
        margin-top:25px;
        display:flex;
        gap:18px;
        font-size:24px;
        ">

            <i class="bi bi-facebook"></i>
            <i class="bi bi-instagram"></i>
            <i class="bi bi-whatsapp"></i>
            <i class="bi bi-youtube"></i>

        </div>

    </div>

</div>
        <p>Responsive eCommerce website with modern UI and payment integration.</p>
    `
},

// Spread Bundle 5 (Pages 09 & 10)
{
  leftHTML: `
<div class="page-number">09</div>

<div class="skills-section">

    <h2 class="section-title">Skills Overview</h2>

    <p class="section-description">
        I combine creative media production with modern web development,
        delivering engaging digital experiences through design, photography,
        videography, and programming.
    </p>

    <div class="skills-grid">

        <!-- Web Development -->
        <div class="skill-card">
            <img src="./image/Skofield.png" alt="HTML">
            <h3>HTML5</h3>
            <p>
                Building clean, semantic and responsive website structures.
            </p>
        </div>

        <div class="skill-card">
            <img src="./image/Skofield.png" alt="CSS">
            <h3>CSS3</h3>
            <p>
                Creating modern layouts, animations and responsive interfaces.
            </p>
        </div>

        <div class="skill-card">
            <img src="./image/skofield.png" alt="JavaScript">
            <h3>JavaScript</h3>
            <p>
                Developing interactive websites with dynamic functionality.
            </p>
        </div>

        <div class="skill-card">
            <img src="./image/Skofield.png" alt="Python">
            <h3>Python</h3>
            <p>
                Writing programs, automation scripts and backend solutions.
            </p>
        </div>

        <!-- Photography -->
        <div class="skill-card media-card">
            <img src="./image/Skofield.png" alt="Photography">
            <h3>Photography</h3>
            <p>
                Professional photography covering portraits, events,
                lifestyle, branding and product photography with attention
                to lighting, composition and storytelling.
            </p>
        </div>

        <!-- Videography -->
        <div class="skill-card media-card">
            <img src="./image/Skofield.png" alt="Videography">
            <h3>Video Camera Handling</h3>
            <p>
                Skilled in operating DSLR and mirrorless cameras,
                stabilizers and tripods for cinematic video production,
                interviews, events and promotional content.
            </p>
        </div>

        <!-- other -->
        <div class="skill-card media-card">
            <img src="./image/Skofield.png" alt="Videography">
            <h3>Video Camera Handling</h3>
            <p>
                Skilled in operating DSLR and mirrorless cameras,
                stabilizers and tripods for cinematic video production,
                interviews, events and promotional content.
            </p>
        </div>
        <!-- other -->
        <div class="skill-card media-card">
            <img src="./image/Skofield.png" alt="Videography">
            <h3>Video Camera Handling</h3>
            <p>
                Skilled in operating DSLR and mirrorless cameras,
                stabilizers and tripods for cinematic video production,
                interviews, events and promotional content.
            </p>
        </div>

    </div>

</div>
`,
    rightHTML: `
    <div class="page-number">10</div>

    <h2 class="section-title">Tools & Technologies</h2>
    <!-- Image -->
    <img
        src="./image/Skofield.png"
        alt="SKOFIELD Photography"
        style="
        width:70%;
        height:50%;
        object-fit:cover;
        transition:1s;
        animation:imageZoom 8s infinite alternate;
        border-radius: 20px 20px 0 0;
        "
    >

    <p class="section-description">
        I work with modern digital tools across software development,
        photography, and creative media production to create professional
        digital experiences and high-quality visual content.
    </p>

    <div class="tools-grid">

        <!-- Development Tools -->
        <div class="tool-card">
            <h3 onclick="openSpread(6)" style="cursor:pointer">Contact</h3>
            <p>
                <strong>VS Code:</strong> A powerful code editor used for
                writing, debugging, and managing web applications.
            </p>

            <p>
                <strong>Git & GitHub:</strong> Version control tools used
                to store, manage, and collaborate on software projects.
            </p>

            <p>
                <strong>Firebase:</strong> A cloud platform used for
                authentication, databases, hosting, and real-time data
                management.
            </p>

            <p>
                <strong>Linux:</strong> An operating system used for
                programming, server management, cybersecurity practice,
                and development environments.
            </p>

            <p>
                <strong>Figma:</strong> A UI/UX design tool used to create
                website layouts, prototypes, and user interfaces.
            </p>
        </div>


        <!-- Photography Tools -->
        <div class="tool-card">
            <h3 onclick="openSpread(5)"  style="cursor:pointer">Textimonial</h3>

            <p>
                <strong>Digital Camera:</strong> Used to capture high-quality
                images by controlling settings like ISO, shutter speed,
                and aperture for different lighting conditions.
            </p>

            <p>
                <strong>Adobe Photoshop:</strong> Used for professional photo
                editing, color correction, retouching, background removal,
                and creative photo manipulation.
            </p>

            <p>
                <strong>Adobe Lightroom:</strong> Used to organize photos,
                adjust brightness, colors, contrast, and create professional
                color grading styles.
            </p>

            <p>
                <strong>Canva:</strong> Used for graphic design, posters,
                social media content, branding materials, and visual layouts.
            </p>

            <p>
                <strong>CapCut / Premiere Pro:</strong> Used for video editing,
                transitions, effects, sound design, and creating engaging
                digital content.
            </p>

            <p>
                <strong>Lighting Equipment:</strong> Softboxes, LED lights,
                and reflectors are used to control shadows, improve image
                quality, and create professional studio effects.
            </p>

        </div>

    </div>
`
},

// Spread Bundle 6 (Pages 11 & 12)
{
leftHTML: `
<style>

/* ==========================
   ACHIEVEMENTS SECTION
========================== */

.achievement-card{

    position:relative;

    display:flex;

    flex-direction:column;

    overflow:hidden;

    border-radius:15px;

    background:linear-gradient(
        145deg,
        rgba(255,255,255,.16),
        rgba(255,255,255,.05)
    );

    border:1px solid rgba(255,255,255,.18);

    backdrop-filter:blur(18px);

    transition:
        transform .5s ease,
        box-shadow .5s ease,
        border-color .5s ease;

    animation:achievementFade 1s ease forwards;

    opacity:0;

}


/* ==========================
   IMAGE
========================== */

.achievement-card img{

    width:100%;

    height:260px;

    display:block;

    object-fit:cover;

    object-position:center;

    border-radius:15px 15px 0 0;

    transition:
        transform .7s ease,
        filter .5s ease;

}


/* ==========================
   CONTENT
========================== */

.achievement-content{

    padding:25px;

    background:rgba(0,0,0,.18);

}


.achievement-content h3{

    font-size:22px;

    font-weight:700;

    margin-bottom:12px;

    color:#f47e2a;

}


.achievement-content p{

    font-size:15px;

    line-height:1.8;

    color:rgba(255,255,255,.88);

}


/* ==========================
   HOVER EFFECT
========================== */

.achievement-card:hover{

    transform:
        translateY(-12px)
        scale(1.02);

    border-color:#f47e2a;

    box-shadow:
        0 20px 40px rgba(0,0,0,.35);

}


.achievement-card:hover img{

    transform:scale(1.08);

    filter:brightness(1.1);

}


/* Shine Effect */

.achievement-card::before{

    content:"";

    position:absolute;

    top:0;

    left:-120%;

    width:100%;

    height:100%;

    background:linear-gradient(
        120deg,
        transparent,
        rgba(255,255,255,.25),
        transparent
    );

    transition:.8s;

}


.achievement-card:hover::before{

    left:120%;

}


/* ==========================
   ANIMATION
========================== */

@keyframes achievementFade{

    from{

        opacity:0;

        transform:
            translateY(50px)
            scale(.95);

    }

    to{

        opacity:1;

        transform:
            translateY(0)
            scale(1);

    }

}


.achievement-card:nth-child(1){

    animation-delay:.2s;

}

.achievement-card:nth-child(2){

    animation-delay:.4s;

}


/* ==========================
   RESPONSIVE
========================== */

@media(max-width:900px){

    .achievement-card img{

        height:220px;

    }

}


@media(max-width:600px){

    .achievement-card{

        border-radius:12px;

    }

    .achievement-card img{

        height:180px;

        border-radius:12px 12px 0 0;

    }

    .achievement-content{

        padding:18px;

    }

    .achievement-content h3{

        font-size:18px;

    }

    .achievement-content p{

        font-size:14px;

    }

}

</style>



<div class="page-number">11</div>

<h2 class="section-title">Achievements</h2>


<p class="section-description">

    A collection of my achievements across technology, photography,
    creative design, and digital media production.

</p>



<div class="achievement-grid">


    <!-- Technology Achievement -->

 




    <!-- Photography Achievement -->

    <div class="achievement-card">


        <img src="./image/Skofield.png" alt="Photography Achievement">


        <div class="achievement-content">


            <h3>Creative Photography & Visual Storytelling</h3>


            <p>

                Developed skills in portrait photography, event coverage,
                composition, lighting techniques, photo editing, and
                creating professional visual content.

            </p>


        </div>


    </div>



</div>
`,
rightHTML: `
<div class="page-number">12</div>

<h2 class="section-title">Certifications</h2>

<p class="section-description">
    My certifications reflect continuous learning in technology, web
    development, cybersecurity, design, and digital media. Each program
    has strengthened my practical skills and professional experience.
</p>

<div class="certificate-grid">

    <!-- Certificate 1 -->
    <div class="certificate-card">

        <img src="./image/Skofield.png" alt="CyberRookies Certificate">

        <div class="certificate-content">

            <h3>CyberRookies Program</h3>

            <p>
                Successfully completed the CyberRookies training program,
                gaining practical knowledge in cybersecurity fundamentals,
                networking, and digital security.
            </p>

        </div>

    </div>


    <!-- Certificate 2 -->
    <div class="certificate-card">

        <img src="./image/Skofield.png" alt="Web Development Certificate">

        <div class="certificate-content">

            <h3>Web Development</h3>

            <p>
                Completed intensive training in HTML, CSS, JavaScript,
                responsive web design, Firebase integration, and modern
                front-end development.
            </p>

        </div>

    </div>


    <!-- Certificate 3 -->
    <div class="certificate-card">

        <img src="./image/Skofield.png" alt="Graphic Design Certificate">

        <div class="certificate-content">

            <h3>Graphic Design</h3>

            <p>
                Developed creative design skills using Canva, Figma,
                Photoshop, and branding principles for digital and print
                media.
            </p>

        </div>

    </div>
    <div class="certificate-card">

        <img src="./image/Skofield.png" alt="Graphic Design Certificate">

        <div class="certificate-content">

            <h3>Graphic Design</h3>

            <p>
                Developed creative design skills using Canva, Figma,
                Photoshop, and branding principles for digital and print
                media.
            </p>

        </div>

    </div>

</div>
`
},

// Spread Bundle 8 (Pages 15 & 16)
{
  leftHTML: `
<div class="page-number">13</div>

<h2 class="section-title">Contact Me</h2>

<p class="section-description">
    Thank you for viewing my portfolio. If you have a project, internship,
    collaboration opportunity, or would like to discuss an idea, I'd be
    happy to hear from you.
</p>

<div class="contact-grid">

    <div class="contact-card">
        <div class="contact-icon">📧</div>
        <h3>Email</h3>
        <p>mrwisdompro57@gmail.com</p>
    </div>

    <div class="contact-card">
        <div class="contact-icon">📱</div>
        <h3>WhatsApp</h3>
        <p>+233 537418840</p>
    </div>

    <div class="contact-card">
        <div class="contact-icon">💼</div>
        <h3>LinkedIn</h3>
        <p>www.linkedin.com/in/
shadrack-tawiah-983197365
</p>
    </div>

    <div class="contact-card">
        <div class="contact-icon">💻</div>
        <h3>GitHub</h3>
        <p>https://github.com/ShadrackTawiah</p>
    </div>

    <div class="contact-card">
        <div class="contact-icon">📍</div>
        <h3>Location</h3>
        <p>Accra, Ghana</p>
    </div>

</div>

<div class="contact-footer">
    <h3>Let's Build Something Amazing Together!</h3>
    <p>
        Available for freelance projects, internships, photography,
        web development, UI/UX design, and creative collaborations.
    </p>
</div>
`,
rightHTML: `
<div class="page-number">14</div>

<div class="thank-you-page">

    <div class="profile-wrapper">

        <div class="profile-ring"></div>

        <img src="./image/Skofield.png"
             alt="Shadrack Tawiah"
             class="profile-image">

    </div>

    <h1>Thank You!</h1>

    <h3>Thank You for Visiting My Portfolio</h3>

    <p>
        I sincerely appreciate you taking the time to explore my portfolio.
        Your interest in my work means a great deal to me. Every project
        reflects my passion for technology, creativity, photography,
        and continuous learning.
    </p>

    <p>
        I look forward to opportunities where I can contribute my skills,
        collaborate with amazing people, and create meaningful digital
        experiences.
    </p>

    <div class="thank-divider"></div>

    <h2>Let's Create Something Amazing Together.</h2>

    <p class="signature">
        <strong>Shadrack Tawiah</strong><br>
        Web Developer • UI/UX Designer • Photographer • Creative Designer
    </p>

</div>
`,
}
        ];

        // RENDER METHOD ACCORDING TO VIEW MODE CONFIGURATIONS
        function renderPortfolioDOM() {
            const container = document.getElementById('portfolioViewBox');
            
            if (currentViewMode === 'spread') {
                container.innerHTML = `
                    <div class="mode-spread" id="magazineSpreadFrame">
                        <section class="spread-pane pane-left fade-in-up" id="pagePaneLeft">
                            ${spreadDataContent[currentSpreadIndex].leftHTML}
                        </section>
                        <section class="spread-pane pane-right fade-in-up" id="pagePaneRight">
                            ${spreadDataContent[currentSpreadIndex].rightHTML}
                        </section>
                    </div>
                `;
                updateSpreadControls();
            } else {
                // FLATTEN ALL PANES TO ONE CONTINUOUS STREAM
                let fullStreamHTML = `<div class="mode-scroll">`;
                spreadDataContent.forEach((spread) => {
                    fullStreamHTML += `
                        <section class="spread-pane pane-left">${spread.leftHTML}</section>
                        <section class="spread-pane pane-right">${spread.rightHTML}</section>
                    `;
                });
                fullStreamHTML += `</div>`;
                container.innerHTML = fullStreamHTML;
            }
            
            // Re-initialize dynamic calculations if elements are rendered
            calculateProjectCost();
        }

        // VIEW MODE SWITCHER TOGGLE ARCHITECTURE
        function switchViewMode(targetMode) {
            currentViewMode = targetMode;
            document.getElementById('btnModeSpread').classList.toggle('active', targetMode === 'spread');
            document.getElementById('btnModeScroll').classList.toggle('active', targetMode === 'scroll');
            renderPortfolioDOM();
        }

        // NAVIGATION FOR SPREAD MODES
        function changeSpreadPage(direction) {
            if (currentViewMode !== 'spread') return;
            const targetIndex = currentSpreadIndex + direction;
            if (targetIndex >= 0 && targetIndex < spreadDataContent.length) {
                currentSpreadIndex = targetIndex;
                renderPortfolioDOM();
            }
        }

        function jumpToChapter(index) {
            if (currentViewMode !== 'spread') return;
            currentSpreadIndex = index;
            renderPortfolioDOM();
        }

        function updateSpreadControls() {
            const prevBtn = document.getElementById('btnPrevPage');
            const nextBtn = document.getElementById('btnNextPage');
            const indicator = document.getElementById('spreadIndicator');

            if(!prevBtn || !nextBtn || !indicator) return;

            prevBtn.style.opacity = currentSpreadIndex === 0 ? "0.3" : "1";
            prevBtn.style.cursor = currentSpreadIndex === 0 ? "not-allowed" : "pointer";
            
            nextBtn.style.opacity = currentSpreadIndex === spreadDataContent.length - 1 ? "0.3" : "1";
            nextBtn.style.cursor = currentSpreadIndex === spreadDataContent.length - 1 ? "not-allowed" : "pointer";

            indicator.innerText = `SPREAD 0${currentSpreadIndex + 1} / 0${spreadDataContent.length}`;
        }

        

        // INTERACTIVE ESTIMATOR ALGORITHM CALCULATIONS
        function calculateProjectCost() {
            const webVal = document.getElementById('slideWeb');
            const mediaVal = document.getElementById('slideMedia');
            const output = document.getElementById('costOutput');

            if(!webVal || !mediaVal || !output) return;

            const baseRateWeb = parseInt(webVal.value) * 800;
            const baseRateMedia = parseInt(mediaVal.value) * 350;
            const calculatedTotal = baseRateWeb + baseRateMedia;

            output.innerText = `GHS ${calculatedTotal.toLocaleString()}`;
        }

        // INTERACTIVE CHATBOT MATRIX RESPONSE SIMULATOR
        function triggerChatResponse(selection) {
            const chatHistory = document.getElementById('chatEngineHistory');
            const optionsPane = document.getElementById('chatEngineOptions');
            if(!chatHistory || !optionsPane) return;

            let userMsg = "";
            let botMsg = "";

            switch(selection) {
                case 'web':
                    userMsg = "I want to explore Web Architecture.";
                    botMsg = "Awesome. Shadrack creates clean frontend systems utilizing HTML/CSS/JavaScript and robust backends[cite: 3]. Let's review your spec requirements!";
                    break;
                case 'video':
                    userMsg = "Looking for premium video editing solutions[cite: 5].";
                    botMsg = "Excellent choice. Skofield merges clean timeline structures with compelling narratives for visual media platforms[cite: 3, 4].";
                    break;
                case 'repair':
                    userMsg = "I need hardware component diagnostic repairs[cite: 5].";
                    botMsg = "Shadrack diagnostic processes include component optimization, cleanup, and hardware component testing[cite: 3, 5].";
                    break;
            }

            // Append User Text choice
            chatHistory.innerHTML += `<div class="chat-msg user">${userMsg}</div>`;
            
            // Auto-respond with typing simulation delays
            optionsPane.style.pointerEvents = "none";
            setTimeout(() => {
                chatHistory.innerHTML += `<div class="chat-msg bot">${botMsg}</div>`;
                chatHistory.scrollTop = chatHistory.scrollHeight;
                optionsPane.style.pointerEvents = "auto";
            }, 600);

            chatHistory.scrollTop = chatHistory.scrollHeight;
        }

        // INITIAL DOM RENDER INVOCATION
        window.addEventListener('DOMContentLoaded', () => {
            renderPortfolioDOM();
        });
    
window.addEventListener('DOMContentLoaded', () => {
    renderPortfolioDOM();
});

// ===============================
// RESPONSIVE CSS IN JAVASCRIPT
// ===============================
const responsiveStyles = `
<style>

/* Tablet */
@media (max-width:1024px){

    .mode-spread{
        display:flex;
        flex-direction:column;
        gap:20px;
        align-items:center;
    }

    .spread-pane{
        width:95% !important;
        max-width:900px;
        min-height:auto;
        padding:30px;
    }

    .image-container-placeholder{
        width:100% !important;
        height:auto !important;
    }

    .image-container-placeholder img{
        width:100% !important;
        height:auto !important;
    }

    .hero-logo{
        width:160px !important;
    }

    .editorial-grid-2x2{
        display:grid;
        grid-template-columns:1fr;
        gap:15px;
    }

    .chat-widget-box{
        width:100%;
    }

}


/* Phone */
@media (max-width:768px){

    body{
        overflow-x:hidden;
    }

    .mode-spread{
        display:flex;
        flex-direction:column;
        gap:25px;
    }

    .spread-pane{
        width:100% !important;
        padding:20px !important;
        min-height:auto !important;
        border-radius:15px;
    }

    .page-number{
        font-size:14px !important;
    }

    h1{
        font-size:2rem !important;
    }

    h2{
        font-size:1.6rem !important;
    }

    h3{
        font-size:1.2rem !important;
    }

    p,
    li{
        font-size:.9rem !important;
    }

    .hero-logo{
        width:120px !important;
    }

    .hero-subtitle{
        font-size:15px !important;
    }

    .image-container-placeholder{
        width:100% !important;
        height:auto !important;
        margin:20px auto !important;
    }

    .image-container-placeholder img{
        width:100% !important;
        height:auto !important;
        object-fit:cover;
    }

    .editorial-grid-2x2{
        display:grid;
        grid-template-columns:1fr;
        gap:15px;
    }

    .toc-list{
        padding:0;
    }

    .toc-item{
        display:flex;
        flex-direction:column;
        gap:8px;
        padding:12px 0;
    }

    .slider-group{
        width:100%;
    }

    input[type="range"]{
        width:100%;
    }

    .chat-widget-box{
        width:100%;
    }

    .chat-options-pane{
        display:flex;
        flex-direction:column;
        gap:10px;
    }

    .chat-opt-btn{
        width:100%;
    }

    #btnPrevPage,
    #btnNextPage,
    #btnModeSpread,
    #btnModeScroll{
        width:100%;
        margin:5px 0;
    }

}

</style>
`;

document.head.insertAdjacentHTML("beforeend", responsiveStyles);

let startX = 0;

document.addEventListener("touchstart", (e)=>{
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e)=>{
    let endX = e.changedTouches[0].clientX;

    if(startX - endX > 50){
        changeSpreadPage(1);
    }

    if(endX - startX > 50){
        changeSpreadPage(-1);
    }
});
function openSpread(index) {

    currentViewMode = "spread";
    currentSpreadIndex = index;

    renderPortfolioDOM();

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}