/***********************
  HAMBURGER MENU
************************/
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  menu.classList.toggle("active");
});

menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    menu.classList.remove("active");
  });
});



/***********************
  PRODUCT GALLERY
************************/
// Images used in MAIN carousel (includes hero image)
const carouselImages = [
  "assets/product/Image_fx (12) 1.png",
  "assets/product/pexels-pixabay-264870 1.png",
  "assets/product/pexels-pixabay-264950 1.png",
  "assets/product/pexels-rethaferguson-3059609 2.png",
  "assets/product/pexels-valeriya-1961782 1.png",
];


let current = 0;

const mainImage = document.getElementById("mainImage");
const dots = document.getElementById("dots");
const thumbs = document.getElementById("thumbs");

// Clear existing
dots.innerHTML = "";
thumbs.innerHTML = "";

// Create dots for ALL carousel images
carouselImages.forEach((src, index) => {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => setImage(index));
  dots.appendChild(dot);
});

// Create thumbnails EXCLUDING the first image
carouselImages.slice(1).forEach((src, index) => {
  const thumb = document.createElement("img");
  thumb.src = src;

  // +1 because thumbnails skip first image
  thumb.addEventListener("click", () => setImage(index + 1));
  thumbs.appendChild(thumb);
});

function setImage(index) {
  current = index;
  mainImage.src = carouselImages[index];
  updateGallery();
}

function updateGallery() {
  [...dots.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
  });

  [...thumbs.children].forEach((thumb, i) => {
    thumb.classList.toggle("active", i + 1 === current);
  });
}

// Navigation arrows
document.getElementById("prev").onclick = () =>
  setImage((current - 1 + carouselImages.length) % carouselImages.length);

document.getElementById("next").onclick = () =>
  setImage((current + 1) % carouselImages.length);

// Initialize
setImage(0);

// Initialize gallery
updateGallery();


/***********************
  FRAGRANCE SELECTION
  (Toggleable Radio)
************************/
const fragranceCards = document.querySelectorAll(".frag");

fragranceCards.forEach(card => {
  const radio = card.querySelector("input[type='radio']");

  card.addEventListener("click", (e) => {
    e.preventDefault(); // prevent default radio behavior

    const isActive = card.classList.contains("active");

    // Clear all selections
    fragranceCards.forEach(c => {
      c.classList.remove("active");
      const r = c.querySelector("input[type='radio']");
      r.checked = false;
    });

    // If it was NOT active, activate it
    if (!isActive) {
      radio.checked = true;
      card.classList.add("active");
    }
    // If it WAS active → leave everything unselected
  });
});



/***********************
  SUBSCRIPTION TOGGLE
************************/
const subscriptions = document.querySelectorAll(".subscription");

subscriptions.forEach(sub => {
  const radio = sub.querySelector("input[type='radio']");

  radio.addEventListener("change", () => {
    subscriptions.forEach(s => s.classList.remove("active"));
    sub.classList.add("active");
  });
});

/***********************
  PERCENTAGE COUNT-UP
************************/
const percentageSection = document.getElementById("percentage");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".count").forEach(el => {
          const target = Number(el.dataset.target);
          let current = 0;

          const interval = setInterval(() => {
            current++;
            el.textContent = current;
            if (current === target) clearInterval(interval);
          }, 20);
        });

        observer.disconnect();
      }
    });
  },
  { threshold: 0.4 }
);

observer.observe(percentageSection);

/***********************
  COLLECTION COUNT-UP
************************/

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {
  const header = item.querySelector(".accordion-header");
  const icon = item.querySelector(".icon");

  header.addEventListener("click", () => {
    accordionItems.forEach(i => {
      i.classList.remove("active");
      i.querySelector(".icon").textContent = "+";
    });

    item.classList.add("active");
    icon.textContent = "−";
  });
});

/***********************
  COMPARISON TABLE
************************/

function positionGTGHighlight() {
  const table = document.querySelector('.comparison-table');
  const gtgHeader = table.querySelector('th:nth-child(2)');
  const highlight = document.querySelector('.gtg-column-highlight');

  const tableRect = table.getBoundingClientRect();
  const colRect = gtgHeader.getBoundingClientRect();

  highlight.style.left = `${colRect.left - tableRect.left}px`;
  highlight.style.width = `${colRect.width}px`;
}

window.addEventListener('load', positionGTGHighlight);
window.addEventListener('resize', positionGTGHighlight);


/***********************
         FOOTER
************************/

document.querySelector(".newsletter-form button").addEventListener("click", () => {
  const email = document.querySelector(".newsletter-form input").value;

  if (!email || !email.includes("@")) {
    alert("Please enter a valid email address");
    return;
  }

  alert("Subscribed successfully!");
});
