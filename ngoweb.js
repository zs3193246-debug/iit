
    // Mobile menu
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    menuBtn.addEventListener("click", ()=> navLinks.classList.toggle("show"));
    navLinks.querySelectorAll("a").forEach(a=>{
      a.addEventListener("click", ()=> navLinks.classList.remove("show"));
    });

    // Active link on scroll
    const sections = [...document.querySelectorAll("main section[id]")];
    const navAs = [...document.querySelectorAll(".nav-a")];

    function setActive(){
      let cur = sections[0].id;
      const y = window.scrollY + 120;
      for(const s of sections){
        if(y >= s.offsetTop) cur = s.id;
      }
      navAs.forEach(a=>{
        a.classList.toggle("active", a.getAttribute("href")==="#"+cur);
      });
    }
    window.addEventListener("scroll", setActive);
    setActive();

    // Reveal animation
    const reveals = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add("show");
      });
    },{threshold:.12});
    reveals.forEach(el=> io.observe(el));

    // Contact (mailto)
    const sendBtn = document.getElementById("sendBtn");
    const note = document.getElementById("note");
    sendBtn.addEventListener("click", ()=>{
      const name = document.getElementById("cName").value.trim();
      const email = document.getElementById("cEmail").value.trim();
      const msg = document.getElementById("cMsg").value.trim();

      if(!name || !email || !msg){
        note.textContent = "Please fill all fields.";
        note.style.color = "#b45309";
        return;
      }
      const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if(!okEmail){
        note.textContent = "Please enter a valid email (example@gmail.com).";
        note.style.color = "#b45309";
        return;
      }

      note.textContent = "Opening email app...";
      note.style.color = "#0b2540";

      const subject = encodeURIComponent("Portfolio Contact - " + name);
      const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + msg);

      // Change this email to your real email
      window.location.href = "mailto:yourmail@gmail.com?subject=" + subject + "&body=" + body;
    });