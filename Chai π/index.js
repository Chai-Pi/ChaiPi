<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Chai π | Content Creator</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Poppins', 'Segoe UI', sans-serif;
      background: linear-gradient(135deg, #0a0a1a 0%, #1a0033 50%, #0a0a1a 100%);
      color: #fff;
      min-height: 100vh;
      overflow-x: hidden;
      position: relative;
    }

    /* Animated gradient background */
    .gradient-bg {
      position: fixed;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(45deg, #0a0a1a, #1a0033, #2d00ff, #8a2be2, #1a0033, #0a0a1a);
      background-size: 400% 400%;
      animation: gradientShift 15s ease infinite;
      z-index: -3;
      opacity: 0.7;
    }

    /* Particle effect overlay */
    .particles {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -2;
      overflow: hidden;
    }

    .particle {
      position: absolute;
      background: rgba(138, 43, 226, 0.5);
      border-radius: 50%;
      animation: float 15s infinite linear;
    }

    /* Glowing orbs */
    .orb {
      position: fixed;
      border-radius: 50%;
      filter: blur(60px);
      z-index: -1;
      opacity: 0.5;
    }

    .orb-1 {
      width: 300px;
      height: 300px;
      background: #8a2be2;
      top: 20%;
      left: 10%;
      animation: pulse 8s infinite alternate;
    }

    .orb-2 {
      width: 400px;
      height: 400px;
      background: #2d00ff;
      bottom: 10%;
      right: 10%;
      animation: pulse 12s infinite alternate;
    }

    /* Content container with glass effect */
    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-height: 100vh;
    }

    /* Header with fade-in animation */
    header {
      text-align: center;
      margin: 2rem 0;
      opacity: 0;
      animation: fadeIn 1.5s ease forwards;
    }

    h1 {
      font-size: 4rem;
      margin-bottom: 1rem;
      background: linear-gradient(45deg, #8a2be2, #2d00ff, #9370db);
      background-size: 200% 200%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: gradientText 8s ease infinite, glow 2s ease-in-out infinite alternate;
      text-shadow: 0 0 10px rgba(138, 43, 226, 0.5);
    }

    .tagline {
      font-size: 1.2rem;
      color: #b19cd9;
      margin-bottom: 2rem;
    }

    /* Profile section with animation */
    .profile {
      display: flex;
      align-items: center;
      gap: 3rem;
      margin: 2rem 0;
      padding: 2rem;
      background: rgba(10, 10, 26, 0.7);
      border-radius: 20px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(138, 43, 226, 0.3);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
      opacity: 0;
      animation: slideIn 1s ease 0.5s forwards;
      max-width: 900px;
      width: 100%;
    }

    #profile-logo {
      width: 200px;
      height: 200px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid transparent;
      background: linear-gradient(45deg, #8a2be2, #2d00ff) border-box;
      box-shadow: 0 0 20px rgba(138, 43, 226, 0.7);
      animation: gradientBorder 8s ease infinite;
      flex-shrink: 0;
    }

    .bio {
      flex: 1;
    }

    .bio h2 {
      font-size: 2rem;
      margin-bottom: 1rem;
      color: #9370db;
    }

    .bio p {
      line-height: 1.6;
      color: #d8bfd8;
    }

    /* Social links with hover effects */
    .social-section {
      margin: 2rem 0;
      opacity: 0;
      animation: fadeIn 1s ease 1s forwards;
      width: 100%;
      max-width: 900px;
    }

    .social-section h2 {
      text-align: center;
      margin-bottom: 1.5rem;
      font-size: 2rem;
      color: #9370db;
    }

    #connections {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
    }

    .social-card {
      background: rgba(10, 10, 26, 0.7);
      border-radius: 15px;
      padding: 1.5rem;
      text-align: center;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(138, 43, 226, 0.3);
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .social-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(138, 43, 226, 0.4);
      border-color: rgba(138, 43, 226, 0.7);
    }

    .social-card i {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      transition: all 0.3s ease;
    }

    .social-card:hover i {
      transform: scale(1.2);
    }

    .social-card h3 {
      margin-bottom: 0.5rem;
      color: #fff;
    }

    .social-card p {
      color: #b19cd9;
      font-size: 0.9rem;
    }

    .youtube { color: #FF0000; }
    .instagram { color: #C13584; }
    .discord { color: #7289DA; }

    /* Popup modal */
    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
    }

    .modal.active {
      opacity: 1;
      visibility: visible;
    }

    .modal-content {
      background: linear-gradient(135deg, #1a0033, #0a0a1a);
      border-radius: 20px;
      padding: 2rem;
      max-width: 500px;
      width: 90%;
      border: 2px solid #8a2be2;
      box-shadow: 0 0 50px rgba(138, 43, 226, 0.7);
      position: relative;
      transform: scale(0.9);
      transition: all 0.3s ease;
    }

    .modal.active .modal-content {
      transform: scale(1);
    }

    .close-modal {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: none;
      border: none;
      color: #fff;
      font-size: 1.5rem;
      cursor: pointer;
      transition: color 0.3s ease;
    }

    .close-modal:hover {
      color: #ff0000;
    }

    /* Connections Button - Added via JavaScript */
    #connections-button {
      position: fixed;
      bottom: 30px;
      right: 30px;
      padding: 15px 25px;
      background: linear-gradient(45deg, #8a2be2, #2d00ff);
      color: white;
      border: none;
      border-radius: 50px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 5px 15px rgba(138, 43, 226, 0.4);
      transition: all 0.3s ease;
      z-index: 999;
      display: flex;
      align-items: center;
      gap: 8px;
      animation: pulse 2s infinite;
    }

    #connections-button:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(138, 43, 226, 0.6);
      background: linear-gradient(45deg, #2d00ff, #8a2be2);
    }

    #connections-button:active {
      transform: translateY(0);
      box-shadow: 0 5px 15px rgba(138, 43, 226, 0.4);
    }

    /* Animations */
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes gradientText {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes glow {
      from { text-shadow: 0 0 10px rgba(138, 43, 226, 0.5); }
      to { text-shadow: 0 0 20px rgba(138, 43, 226, 0.8), 0 0 30px rgba(138, 43, 226, 0.6); }
    }

    @keyframes gradientBorder {
      0% { border-color: #8a2be2; }
      50% { border-color: #2d00ff; }
      100% { border-color: #8a2be2; }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-50px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes pulse {
      from { transform: scale(1); box-shadow: 0 5px 15px rgba(138, 43, 226, 0.4); }
      to { transform: scale(1.05); box-shadow: 0 5px 20px rgba(138, 43, 226, 0.6); }
    }

    @keyframes float {
      0% { transform: translateY(0) rotate(0deg); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .profile {
        flex-direction: column;
        text-align: center;
      }
      
      h1 {
        font-size: 2.5rem;
      }
      
      #connections {
        grid-template-columns: 1fr;
      }
      
      #connections-button {
        bottom: 20px;
        right: 20px;
        padding: 12px 20px;
        font-size: 1rem;
      }
    }
  </style>
</head>
<body>
  <!-- Animated background elements -->
  <div class="gradient-bg"></div>
  <div class="particles" id="particles"></div>
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>

  <div class="container">
    <header>
      <h1>Chai π</h1>
      <p class="tagline">Gamer • Content Creator • Dreamer</p>
    </header>

    <section class="profile">
      <img 
        id="profile-logo" 
        src="https://media.discordapp.net/attachments/1404213277936062636/1436959961618972714/20251012_073259.jpg?ex=692152c0&is=69200140&hm=41bde385db4818c7e40237423699f60506c7fa1964633ba28c93b5e64613c1d9&=&format=webp&width=930&height=930" 
        alt="Chai π Profile Logo" 
      />
      <div class="bio">
        <h2>About Me</h2>
        <p>Well, my real name is Jordan, but I'd prefer if you all called me Chai π, or just Chai for short, hehe. I'm just an ordinary guy who loves games and the simple things in life, with a big dream of becoming a content creator.</p>
        <p>When I'm not gaming, you can find me experimenting with new content ideas or connecting with my amazing community across different platforms.</p>
      </div>
    </section>

    <section class="social-section">
      <h2>Find Me On</h2>
      <div id="connections">
        <div class="social-card" onclick="window.open('https://www.youtube.com/@chai_pi', '_blank')">
          <i class="fab fa-youtube youtube"></i>
          <h3>YouTube 1</h3>
          <p>Main channel</p>
        </div>
        <div class="social-card" onclick="window.open('https://youtube.com/channel/CHANNEL2', '_blank')">
          <i class="fab fa-youtube youtube"></i>
          <h3>YouTube 2</h3>
          <p>Gaming channel</p>
        </div>
        <div class="social-card" onclick="window.open('https://www.instagram.com/officialchai_pi?igsh=MW4zY2ZocnBjMGcyNw==', '_blank')">
          <i class="fab fa-instagram instagram"></i>
          <h3>Instagram</h3>
          <p>Daily updates & photos</p>
        </div>
        <div class="social-card" onclick="window.open('https://discord.gg/xp4rvnx2rc', '_blank')">
          <i class="fab fa-discord discord"></i>
          <h3>Discord</h3>
          <p>Join my server!</p>
        </div>
      </div>
    </section>
  </div>

  <!-- Connections Button -->
  <button id="connections-button">
    <i class="fas fa-link"></i> Connections
  </button>

  <script>
    // Create particles for background
    function createParticles() {
      const particlesContainer = document.querySelector('.particles');
      const particleCount = 30;
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties for each particle
        const size = Math.random() * 10 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 15;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}vw`;
        particle.style.top = `${posY}vh`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        particlesContainer.appendChild(particle);
      }
    }
    
    // Initialize the page
    document.addEventListener('DOMContentLoaded', function() {
      // Create background particles
      createParticles();
      
      // Add click event to the connections button
      document.getElementById('connections-button').addEventListener('click', function() {
        // Smooth scroll to the social connections section
        document.querySelector('.social-section').scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  </script>
</body>
</html>