const buttons = document.querySelectorAll('.card-btn');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {

    buttons.forEach((b) => {
      b.style.outline = ''; 
      b.style.border = '';
      b.style.backgroundColor = '';
      const icon = b.querySelector('.btn-icon');
      if (icon) icon.style.color = '';
    });

    btn.style.outline = '2px rgba(124, 154, 255, 0.4) solid'; 
    btn.style.border = '2px #3B68FC solid';
    btn.style.backgroundColor = 'rgba(124, 154, 255, 0.2)';

    const activeIcon = btn.querySelector('.btn-icon');
    if (activeIcon) activeIcon.style.color = '#3B68FC';

    document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});


document.querySelector('button').addEventListener('click', () => {
  const activePanel = document.querySelector('.panel.active');
  if (activePanel) {
    clearCalculator(activePanel);
  }
});


function clearCalculator(target) {
  const inputs = target.querySelectorAll('input');
  inputs.forEach(input => {
    const gallon_input_field = input.closest('.gallon-paint-class');
    input.value = gallon_input_field ? '0' : '';
  })
}


function formatNumber(n) {
  if (!isFinite(n)) return '0';
  const rounded = Math.round(n * 100) / 100;
  return rounded.toString();
}


const $element = (selector) =>  document.querySelector(selector);
const PER_GALLON = 350; // Estimated square meter per 1 gallon of paint



// Sqaure room computation
function squareCompute(e) {
  const length = parseFloat($element('#length-input').value) || 0;
  const width = parseFloat($element('#width-input').value) || 0;
  const meterArea = $element('#sqrft-input');
  const gallonPaint = $element('#gallon-paint-input');

  const AREA = (e && e.target.id === 'sqrft-input') 
  ? parseFloat(meterArea.value) || 0
  : length * width;

  const GALLON_PAINT = AREA ? Math.ceil(AREA / PER_GALLON) : 0;

  if (!e || e.target.id !== 'sqrft-input') {
    meterArea.value = AREA ? formatNumber(AREA) : '';
  }
  gallonPaint.value = formatNumber(GALLON_PAINT);
}

['length-input', 'width-input', 'sqrft-input', 'gallon-paint-input'].forEach((input) => {
  $element(`#${input}`).addEventListener('input', squareCompute);
});
// -----------------------


// L SHAPED COMPUTATION
function lShapeComputation() {
  const lengthA = parseFloat($element('#length1-input').value) || 0;
  const lengthB = parseFloat($element('#length2-input').value) || 0;
  const widthA = parseFloat($element('#width1-input').value) || 0;
  const widthB = parseFloat($element('#width2-input').value) || 0;
  const gallonPaint2 = $element('#gallon-paint-input2');

  const A = lengthA * widthA;
  const B = lengthB * widthB;
  const AREA2 = A + B;
  const GALLON_PAINT2 = Math.ceil(AREA2 / PER_GALLON);

  gallonPaint2.value = formatNumber(GALLON_PAINT2);
}

[ 'length1-input', 'length2-input', 'width1-input', 'width2-input', 'gallon-paint-input2' ].forEach((input) => {
  $element(`#${input}`).addEventListener('input', lShapeComputation);
});

// -----------------------


// Round shaped room
function roundShapedComputation(e) {
  const radius = $element('#radius-input');
  const diameter = $element('#diameter-input');
  const meterArea2 = $element('#sqrfoot-input2');
  const gallonPaint3 = $element('#gallon-paint-input3');
  const π = Math.PI;

  let RADIUS = parseFloat(radius.value) || 0;
  let DIAMETER = parseFloat(diameter.value) || 0;

  if (e && e.target.id === 'radius-input') {
    DIAMETER = RADIUS * 2;
    diameter.value = RADIUS ? formatNumber(DIAMETER) : '';
  } else if (e && e.target.id === 'diameter-input') {
    RADIUS = DIAMETER / 2;
    radius.value = DIAMETER ? formatNumber(RADIUS) : '';
  }

  const AREA3 = (e && e.target.id === 'sqrfoot-input2') 
  ? parseFloat(meterArea2.value) || 0
  : (π * RADIUS**2);

  const GALLON_PAINT3 = Math.ceil(AREA3 / PER_GALLON);
  
  if (!e || e.target.id !== 'sqrfoot-input2') {
    meterArea2.value = AREA3 ? formatNumber(AREA3) : '';
  }
  gallonPaint3.value = formatNumber(GALLON_PAINT3); 
  
}

[ 'radius-input', 'diameter-input', 'sqrfoot-input2', 'gallon-paint-input3' ].forEach((input) => {
  $element(`#${input}`).addEventListener('input', roundShapedComputation);
})
// -----------------------


squareCompute();
lShapeComputation();
roundShapedComputation();
