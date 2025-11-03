  function toggleMenu(category) {
    const body = document.body;

    // Ndrysho background sipas kategorisë
    switch (category) {
      case 'hot':
        body.style.backgroundImage = "url('caffe.jpg')";
        break;
      case 'cold':
        body.style.backgroundImage = "url('cold.jpg')";
        break;
      case 'beer':
        body.style.backgroundImage = "url('birr.jpg')";
        break;
      case 'cocktails':
        body.style.backgroundImage = "url('coctkails.jpg')";
        break;
      case 'noalcohol':
        body.style.backgroundImage = "url('noalcohol.jpg')";
        break;
      case 'shots':
        body.style.backgroundImage = "url('shots.jpg')";
        break;
      case 'alcoholic':
        body.style.backgroundImage = "url('alkoolike.jpg')";
        break;
         case 'vere':
        body.style.backgroundImage = "url('cold.jpg')";
        break;
      default:
        body.style.backgroundImage = "none";
    }

    // Shfaq vetëm kolonën e zgjedhur
    const allColumns = document.querySelectorAll('.column');
    allColumns.forEach(col => {
      col.style.display = col.id === category ? 'block' : 'none';
    });
  }

 // toggleMenu funksioni i njëjtë

window.onload = function () {
  // Fsheh të gjitha kolonat
  const allColumns = document.querySelectorAll('.column');
  allColumns.forEach(col => {
    col.style.display = 'none';
  });

const body = document.body;

body.style.height = '100vh';
body.style.margin = '0';
body.style.padding = '2rem';
body.style.boxSizing = 'border-box';
body.style.fontFamily = "'Segoe UI', sans-serif";
body.style.color = '#ffffff';
body.style.backgroundSize = 'cover';
body.style.backgroundPosition = 'center';
body.style.transition = 'background-image 0.5s ease-in-out';
body.style.position = 'relative';
body.style.zIndex = '0';
body.style.backgroundImage = "url('cold.jpg')";
};

