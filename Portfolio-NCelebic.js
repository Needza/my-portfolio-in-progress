let aboutSection = document.getElementById("about");
let projectsSection = document.getElementById("projects");
function showAbout() {
  aboutSection.innerHTML = 
    `<h2>About</h2>
    <img src="./images/1.1.jpg" width="400">
    <img src="./images/1.2.jpg" width="400">
    <p>Ovo je privremeni tekst koji se koristi samo za popunjavanje prostora. Možeš ga zameniti svojim sadržajem kada budeš finalizirao dizajn. Ideja je da ti pomogne da vidiš kako će sajt izgledati sa pravim tekstom, bez potrebe da unapred pišeš sve detalje o sebi.</p>`
}

function showProjects() {
  projectsSection.innerHTML = 
    `<h2>Projects</h2>
    <div class="projects-info">
      <p>Ovo je privremeni tekst koji se koristi samo za popunjavanje prostora. Možeš ga zameniti svojim sadržajem kada budeš finalizirao dizajn. Ideja je da ti pomogne da vidiš kako će sajt izgledati sa pravim tekstom, bez potrebe da unapred pišeš sve detalje o sebi.Ovo je privremeni tekst koji se koristi samo za popunjavanje prostora. Možeš ga zameniti svojim sadržajem kada budeš finalizirao dizajn. Ideja je da ti pomogne da vidiš kako će sajt izgledati sa pravim tekstom, bez potrebe da unapred pišeš sve detalje o sebi.Ovo je privremeni tekst koji se koristi samo za popunjavanje prostora. Možeš ga zameniti svojim sadržajem kada budeš finalizirao dizajn. Ideja je da ti pomogne da vidiš kako će sajt izgledati sa pravim tekstom, bez potrebe da unapred pišeš sve detalje o sebi.Ovo je privremeni tekst koji se koristi samo za popunjavanje prostora. Možeš ga zameniti svojim sadržajem kada budeš finalizirao dizajn. Ideja je da ti pomogne da vidiš kako će sajt izgledati sa pravim tekstom, bez potrebe da unapred pišeš sve detalje o sebi.Ovo je privremeni tekst koji se koristi samo za popunjavanje prostora. Možeš ga zameniti svojim sadržajem kada budeš finalizirao dizajn. Ideja je da ti pomogne da vidiš kako će sajt izgledati sa pravim tekstom, bez potrebe da unapred pišeš sve detalje o sebi.</p>
    </div>
    <div class="projects-links-container">
      <div class="projects-links">
      
        <span>Dice-rolling</span>
        <a href="https://needza.github.io/Dice-rolling/" target="_blank"><input class="preview-btn" type="button" id="dice" value="Show Project"></a>
        
      
      
        <span>Stopwatch</span>
        <a href="https://needza.github.io/Stopwatch/" target="_blank"><input class="preview-btn" type="button" id="stopwatch" value="Show Project"></a>
        
      
      
        <span>Temperature Conversion</span>
        <a href="https://needza.github.io/Temperature-converson-program/" target="_blank"><input class="preview-btn" type="button" id="temp-conv" value="Show Project"></a>
        

        <span>Rock Paper Scissors</span>
        <a href="https://needza.github.io/Rock-paper-scissors/" target="_blank"><input class="preview-btn" type="button" id="rock-paper-scissors" value="Show Project"></a>

        <span>Digital Watch</span>
        <a href="https://needza.github.io/Digital-watch/" target="_blank"><input class="preview-btn" type="button" id="d-watch" value="Show Project"></a>

        
        
    </div>
    </div>`
  };