let currentModule = 'button';

function switchModule(moduleName) {
  currentModule = moduleName;

  // 1. Update Sidebar UI
  document.querySelectorAll('[id^="nav-btn-"]').forEach(btn => {
    if (btn.id === `nav-btn-${moduleName}`) {
      btn.classList.add('bg-blue-50', 'text-blue-600', 'border-blue-600');
      btn.classList.remove('text-slate-500', 'border-transparent', 'hover:bg-slate-50', 'hover:text-slate-900');
    } else {
      btn.classList.remove('bg-blue-50', 'text-blue-600', 'border-blue-600');
      btn.classList.add('text-slate-500', 'border-transparent', 'hover:bg-slate-50', 'hover:text-slate-900');
    }
  });

  // 2. toggle Forms
  // specific modules
  const btnModule = document.getElementById('module-button');
  const cardModule = document.getElementById('module-card');
  const inputModule = document.getElementById('module-input');
  const bgModule = document.getElementById('module-background');
  const spinModule = document.getElementById('module-spinner');
  const formModule = document.getElementById('module-form');
  const alertModule = document.getElementById('module-alert');
  const avatarModule = document.getElementById('module-avatar');
  const badgeModule = document.getElementById('module-badge');
  const progressModule = document.getElementById('module-progress');
  const modalModule = document.getElementById('module-modal');
  const breadcrumbModule = document.getElementById('module-breadcrumb');
  const navbarModule = document.getElementById('module-navbar');
  const heroModule = document.getElementById('module-hero');
  const footerModule = document.getElementById('module-footer');
  const liveCanvasModule = document.getElementById('module-live-canvas');

  if (btnModule) btnModule.classList.toggle('hidden', moduleName !== 'button');
  if (cardModule) cardModule.classList.toggle('hidden', moduleName !== 'card');
  if (inputModule) inputModule.classList.toggle('hidden', moduleName !== 'input');
  if (bgModule) bgModule.classList.toggle('hidden', moduleName !== 'background');
  if (spinModule) spinModule.classList.toggle('hidden', moduleName !== 'spinner');
  if (liveCanvasModule) liveCanvasModule.classList.toggle('hidden', moduleName !== 'live-canvas');
  if (formModule) formModule.classList.toggle('hidden', moduleName !== 'form');
  if (alertModule) alertModule.classList.toggle('hidden', moduleName !== 'alert');
  if (avatarModule) avatarModule.classList.toggle('hidden', moduleName !== 'avatar');
  if (badgeModule) badgeModule.classList.toggle('hidden', moduleName !== 'badge');
  if (progressModule) progressModule.classList.toggle('hidden', moduleName !== 'progress');
  if (modalModule) modalModule.classList.toggle('hidden', moduleName !== 'modal');
  if (breadcrumbModule) breadcrumbModule.classList.toggle('hidden', moduleName !== 'breadcrumb');
  if (navbarModule) navbarModule.classList.toggle('hidden', moduleName !== 'navbar');
  if (heroModule) heroModule.classList.toggle('hidden', moduleName !== 'hero');
  if (footerModule) footerModule.classList.toggle('hidden', moduleName !== 'footer');

  // 4. Toggle Shared Sections based on Module
  // Background module doesn't need Layout or Typography settings
  const layoutSec = document.getElementById('section-layout');
  const typeSec = document.getElementById('section-typography');

  const isBg = (moduleName === 'background');
  const isSpinner = (moduleName === 'spinner');
  const isAvatar = (moduleName === 'avatar');
  const isBadge = (moduleName === 'badge');
  const isProgress = (moduleName === 'progress');
  const isModal = (moduleName === 'modal');
  const isBreadcrumb = (moduleName === 'breadcrumb');
  const isNavbar = (moduleName === 'navbar');
  const isHero = (moduleName === 'hero');
  const isFooter = (moduleName === 'footer');

  const isLiveCanvas = (moduleName === 'live-canvas');

  const hideShared = !isBg && !isSpinner && !isAvatar && !isBadge && !isProgress && !isModal && !isBreadcrumb && !isNavbar && !isHero && !isFooter && !isLiveCanvas;

  // Helper to toggle section + its divider
  const toggleSec = (sec, show) => {
    if (sec) {
      sec.classList.toggle('hidden', !show);
      const div = sec.previousElementSibling;
      if (div && div.classList.contains('h-px')) div.classList.toggle('hidden', !show);
    }
  };

  toggleSec(layoutSec, hideShared);
  toggleSec(typeSec, hideShared);

  // 3. Update Preview
  if (moduleName === 'live-canvas') {
    initCanvasMode();
  } else {
    updateComponent();
  }
}

function updateComponent() {
  if (currentModule === 'button') {
    buildButton();
  } else if (currentModule === 'card') {
    buildCard();
  } else if (currentModule === 'input') {
    buildInput();
  } else if (currentModule === 'background') {
    buildBackground();
  } else if (currentModule === 'spinner') {
    buildSpinner();
  } else if (currentModule === 'form') {
    buildForm();
  } else if (currentModule === 'alert') {
    buildAlert();
  } else if (currentModule === 'avatar') {
    buildAvatar();
  } else if (currentModule === 'badge') {
    buildBadge();
  } else if (currentModule === 'progress') {
    buildProgress();
  } else if (currentModule === 'modal') {
    buildModal();
  } else if (currentModule === 'breadcrumb') {
    buildBreadcrumb();
  } else if (currentModule === 'navbar') {
    buildNavbar();
  } else if (currentModule === 'hero') {
    buildHero();
  } else if (currentModule === 'footer') {
    buildFooter();
  }
}

function buildButton() {
  // 1. Gather Values
  const text = document.getElementById('prop-text').value;
  const id = document.getElementById('prop-id').value;
  const type = document.getElementById('prop-type').value;
  const iconClass = document.getElementById('prop-icon').value;

  // Size & Layout
  const px = document.getElementById('prop-px').value;
  const py = document.getElementById('prop-py').value;
  const width = document.getElementById('prop-width').value;

  // Typography
  const font = document.getElementById('prop-font').value;
  const textSize = document.getElementById('prop-text-size').value;
  const fontWeight = document.getElementById('prop-font-weight').value;
  const textColor = document.getElementById('prop-text-color').value;
  const tracking = document.getElementById('prop-tracking').value;

  // Background & Visual
  const useGradient = document.getElementById('prop-use-gradient').checked;
  const gradFrom = document.getElementById('prop-gradient-from').value;
  const gradTo = document.getElementById('prop-gradient-to').value;

  // Toggle Inputs Visibility
  document.getElementById('solid-bg-input').classList.toggle('hidden', useGradient);
  document.getElementById('gradient-bg-input').classList.toggle('hidden', !useGradient);

  const bgColor = document.getElementById('prop-bg-color').value;
  const rounded = document.getElementById('prop-rounded').value;
  const shadow = document.getElementById('prop-shadow').value;

  // Border
  // Border
  let borderWidth = document.getElementById('prop-border-width').value;
  const customBorder = document.getElementById('prop-border-custom').value;
  if (customBorder && customBorder > 0) {
    borderWidth = `border-[${customBorder}px]`;
  }
  const borderColor = document.getElementById('prop-border-color').value;

  // States
  const hoverBg = document.getElementById('prop-hover-bg').value;
  const transition = document.getElementById('prop-transition').value;
  const scale = document.getElementById('prop-scale').checked;

  // 2. Build Tailwind Classes
  let classes = [];

  // Layout
  classes.push(`px-${px}`);
  classes.push(`py-${py}`);
  classes.push(width);
  classes.push('flex items-center gap-2');

  // Alignment
  const textAlign = document.getElementById('prop-text-align').value;
  if (textAlign === 'text-left') classes.push('justify-start');
  else if (textAlign === 'text-right') classes.push('justify-end');
  else classes.push('justify-center');

  // Typography
  classes.push(font);
  classes.push(textSize);
  classes.push(fontWeight);
  classes.push(tracking);
  classes.push(`text-[${textColor}]`);

  // Background
  if (useGradient) {
    const gradDir = document.getElementById('prop-gradient-dir').value;
    const useVia = document.getElementById('prop-use-via').checked;
    const gradVia = document.getElementById('prop-gradient-via').value;

    let gradClass = `bg-gradient-${gradDir} from-[${gradFrom}]`;
    if (useVia) gradClass += ` via-[${gradVia}]`;
    gradClass += ` to-[${gradTo}]`;
    classes.push(gradClass);
  } else {
    classes.push(`bg-[${bgColor}]`);
  }
  classes.push(rounded);
  classes.push(shadow);

  // Border
  classes.push(borderWidth);
  if (borderWidth !== 'border-0') {
    classes.push(`border-[${borderColor}]`);
  }

  // States & Animation
  classes.push(`hover:bg-[${hoverBg}]`);

  if (transition !== 'none') {
    if (transition === 'all') classes.push('transition-all');
    else if (transition === 'colors') classes.push('transition-colors');
    else if (transition === 'transform') classes.push('transition-transform');
    classes.push('duration-200'); // Default duration
  }

  if (scale) {
    classes.push('active:scale-95');
  }

  // Join classes
  const classString = classes.join(' ');

  // 3. Build HTML
  let innerContent = `<span>${text}</span>`;

  if (iconClass) {
    // Simple heuristic: icon before text
    innerContent = `<i class="${iconClass} text-lg"></i> ${innerContent}`;
  }

  // Construct the full element string
  // We add ID and Type if provided
  let attributes = `type="${type}"`;
  const ariaLabel = document.getElementById('prop-aria-label').value;
  if (ariaLabel) attributes += ` aria-label="${ariaLabel}"`;
  if (id) attributes += ` id="${id}"`;

  const html = `<button class="${classString}" ${attributes}>
    ${innerContent}
</button>`;

  // 4. Update Preview
  const container = document.getElementById('component-preview');
  container.innerHTML = html;

  // 5. Update Code Output
  updateCodeDisplay(html, classString, innerContent, attributes);
}

let explicitCodeMode = 'html'; // default

function setCodeMode(mode) {
  explicitCodeMode = mode;

  // Update tabs visual state
  document.querySelectorAll('.code-tab').forEach(btn => {
    if (btn.dataset.mode === mode) {
      btn.classList.add('text-blue-600', 'border-blue-600', 'bg-blue-50');
      btn.classList.remove('text-slate-500', 'border-transparent', 'hover:text-slate-700');
    } else {
      btn.classList.remove('text-blue-600', 'border-blue-600', 'bg-blue-50');
      btn.classList.add('text-slate-500', 'border-transparent', 'hover:text-slate-700');
    }
  });

  // Update Prism language class
  const codeBlock = document.getElementById('code-output');
  codeBlock.className = ''; // Reset
  if (mode === 'react') codeBlock.classList.add('language-jsx');
  else if (mode === 'vue' || mode === 'html' || mode === 'bootstrap') codeBlock.classList.add('language-html');
  else if (mode === 'tailwind') codeBlock.classList.add('language-css');
  else codeBlock.classList.add('language-markup');

  // Re-trigger update to regenerat code
  updateComponent();
}




function buildCard() {
  // Gather Card Specific Values
  const showImage = document.getElementById('card-show-image').checked;
  const imageUrl = document.getElementById('card-image-url').value;

  // Image Options
  const imgHeight = document.getElementById('card-img-height').value;
  const imgFit = document.getElementById('card-img-fit').value;
  const imgPos = document.getElementById('card-img-pos').value;

  const badgeText = document.getElementById('card-badge').value;
  const title = document.getElementById('card-title').value;
  const desc = document.getElementById('card-desc').value;
  const btnText = document.getElementById('card-btn-text').value;

  // Gather Layout Values
  const count = parseInt(document.getElementById('card-count').value) || 1;
  const cols = document.getElementById('card-cols').value;
  const gap = document.getElementById('card-gap').value;

  // Gather Shared Values (Container Styles)
  const rounded = document.getElementById('prop-rounded').value;
  const shadow = document.getElementById('prop-shadow').value;
  const px = document.getElementById('prop-px').value;
  const py = document.getElementById('prop-py').value;
  const textAlign = document.getElementById('prop-text-align').value;
  const textColor = document.getElementById('prop-text-color').value;

  // Background
  const useGradient = document.getElementById('prop-use-gradient').checked;
  const gradFrom = document.getElementById('prop-gradient-from').value;
  const gradTo = document.getElementById('prop-gradient-to').value;
  const bgColor = document.getElementById('prop-bg-color').value;

  // Toggle Inputs Visibility
  document.getElementById('solid-bg-input').classList.toggle('hidden', useGradient);
  document.getElementById('gradient-bg-input').classList.toggle('hidden', !useGradient);

  // Card Classes
  let cardClasses = ['overflow-hidden', 'flex', 'flex-col']; // Background handled below

  if (useGradient) {
    const gradDir = document.getElementById('prop-gradient-dir').value;
    const useVia = document.getElementById('prop-use-via').checked;
    const gradVia = document.getElementById('prop-gradient-via').value;

    let gradClass = `bg-gradient-${gradDir} from-[${gradFrom}]`;
    if (useVia) gradClass += ` via-[${gradVia}]`;
    gradClass += ` to-[${gradTo}]`;

    cardClasses.push(gradClass);
  } else {
    cardClasses.push(`bg-[${bgColor}]`);
  }

  cardClasses.push(textAlign);
  cardClasses.push(`text-[${textColor}]`); // Apply base text color

  cardClasses.push(rounded);
  cardClasses.push(shadow);
  // Border
  let borderWidth = document.getElementById('prop-border-width').value;
  const customBorder = document.getElementById('prop-border-custom').value;
  const borderColor = document.getElementById('prop-border-color').value;

  if (customBorder && customBorder > 0) {
    borderWidth = `border-[${customBorder}px]`;
  }

  // Apply Border
  // If standard classes are used, we might need 'border' class if borderWidth is e.g. 'border-2'
  // Actually standard option 'border' is 1px. 'border-2' is 2px.
  // If custom, it is 'border-[Npx]'.
  // We should ensure 'border' 'border-slate-200' logic is respected.

  // If user selected None (border-0) but custom is set, custom wins.

  if (borderWidth === 'border-0' && (!customBorder || customBorder == 0)) {
    // No border
  } else {
    // Add border width class
    cardClasses.push(borderWidth);
    // Add default or custom color
    cardClasses.push(`border-[${borderColor}]`);
    // Tailwind requires 'border-solid' (default) but also 'border' for color to work?
    // Actually `border-width` utilities usually suffice.
  }

  // Image Classes
  let imgClasses = ['w-full', 'text-slate-300'];
  imgClasses.push('h-full'); // Image fills container

  let imgContainerClasses = ['w-full', 'overflow-hidden', 'relative', 'shrink-0'];
  imgContainerClasses.push(imgHeight);

  imgClasses.push(imgFit);
  imgClasses.push(imgPos);


  // Create Single Card HTML
  const singleCardHtml = `
    <div class="${cardClasses.join(' ')}">
        ${showImage ? `<div class="${imgContainerClasses.join(' ')}">
            <img src="${imageUrl}" class="${imgClasses.join(' ')}" alt="Card Image" onerror="this.src='https://via.placeholder.com/300?text=Error'; this.style.objectFit='contain';">
            ${badgeText ? `<span class="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded-md text-slate-800 shadow-sm">${badgeText}</span>` : ''}
        </div>` : ''}
        <div class="px-${px} py-${py} space-y-4 flex flex-col flex-1">
            <div class="flex-1">
                <h3 class="text-lg font-bold leading-tight">${title}</h3>
                <p class="text-sm mt-1 leading-relaxed opacity-80">${desc}</p>
            </div>
            <button class="w-full bg-slate-900 text-white font-medium py-2.5 rounded-lg text-sm hover:bg-slate-800 transition-colors shrink-0">
                ${btnText}
            </button>
        </div>
    </div>`;

  // Wrapper Grid HTML
  let gridClasses = ['grid', 'w-full', 'max-w-6xl'];
  gridClasses.push(`grid-cols-1 md:grid-cols-${cols}`);
  gridClasses.push(`gap-${gap}`);

  let html = `<div class="${gridClasses.join(' ')}">`;
  for (let i = 0; i < count; i++) {
    html += '\n' + singleCardHtml;
  }
  html += '\n</div>';

  document.getElementById('component-preview').innerHTML = html;
  updateCodeDisplay(html, cardClasses.join(' '), desc, '', singleCardHtml);
}


function buildInput() {
  // Gather Input Specific Values
  const label = document.getElementById('input-label').value;
  const type = document.getElementById('input-type').value;
  const placeholder = document.getElementById('input-placeholder').value;
  const helper = document.getElementById('input-helper').value;

  // Shared Values
  const width = document.getElementById('prop-width').value;
  const rounded = document.getElementById('prop-rounded').value;
  const shadow = document.getElementById('prop-shadow').value;

  // Border
  let borderWidth = document.getElementById('prop-border-width').value;
  const customBorder = document.getElementById('prop-border-custom').value;
  const borderColor = document.getElementById('prop-border-color').value;
  if (customBorder && customBorder > 0) borderWidth = `border-[${customBorder}px]`;

  const bgColor = document.getElementById('prop-bg-color').value;
  // const useGradient = document.getElementById('prop-use-gradient').checked; 

  const px = document.getElementById('prop-px').value;
  const py = document.getElementById('prop-py').value;

  // Input Classes
  let classes = ['block'];
  // Width
  if (width === 'w-auto') classes.push('w-64'); // Default width if auto
  else classes.push(width);

  classes.push(rounded);
  classes.push(shadow);

  // Border
  classes.push(borderWidth);
  if (borderWidth !== 'border-0') classes.push(`border-[${borderColor}]`);
  else classes.push('border-0'); // Explicit border-0

  // Px Py
  classes.push(`px-${px}`);
  classes.push(`py-${py}`);

  // Bg
  classes.push(`bg-[${bgColor}]`);

  // Standard focus styles
  classes.push('focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all');
  classes.push('text-slate-900'); // Default text color

  const classString = classes.join(' ');

  const html = `<div class="${width === 'w-full' ? 'w-full' : 'w-auto'}">
    ${label ? `<label class="block text-sm font-medium text-slate-700 mb-1">${label}</label>` : ''}
    <input type="${type}" 
        class="${classString}" 
        placeholder="${placeholder}">
    ${helper ? `<p class="mt-1 text-sm text-slate-500">${helper}</p>` : ''}
</div>`;

  document.getElementById('component-preview').innerHTML = html;
  updateCodeDisplay(html, classString, label, '');
}


function buildBackground() {
  const pattern = document.getElementById('bg-pattern').value;
  let html = '';

  // Default container for preview
  const wrapperClass = "relative h-full w-full min-h-[400px] bg-white overflow-hidden rounded-lg border border-slate-200 shadow-sm flex items-center justify-center";

  if (pattern === 'grid') {
    html = `<div class="${wrapperClass}">
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    <div class="relative z-10">
        <span class="text-slate-900/20 text-5xl font-black uppercase tracking-widest select-none">Grid</span>
    </div>
</div>`;
  } else if (pattern === 'dots') {
    html = `<div class="${wrapperClass}">
    <div class="absolute inset-0 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
    <div class="relative z-10">
        <span class="text-slate-900/20 text-5xl font-black uppercase tracking-widest select-none">Dots</span>
    </div>
</div>`;
  } else if (pattern === 'mesh') {
    const bgColor = document.getElementById('prop-bg-color').value;
    const from = document.getElementById('prop-gradient-from').value;
    const to = document.getElementById('prop-gradient-to').value;
    const useVia = document.getElementById('prop-use-via').checked;
    const via = document.getElementById('prop-gradient-via').value;

    const c1 = from; // Blob 1
    const c2 = to;   // Blob 2
    const c3 = useVia ? via : from; // Blob 3 (Use Via or cycle back to From)

    // Replace default bg with chosen bg color
    const meshWrapper = wrapperClass.replace('bg-white', `bg-[${bgColor}]`);

    html = `<div class="${meshWrapper} relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div class="absolute top-[20%] left-[20%] w-72 h-72 bg-[${c1}]/30 rounded-full blur-3xl"></div>
        <div class="absolute top-[10%] right-[20%] w-96 h-96 bg-[${c2}]/30 rounded-full blur-3xl"></div>
        <div class="absolute bottom-[20%] left-[30%] w-80 h-80 bg-[${c3}]/30 rounded-full blur-3xl"></div>
    </div>
    <div class="relative z-10">
        <span class="text-black/10 text-5xl font-black uppercase tracking-widest select-none mix-blend-overlay">Mesh</span>
    </div>
</div>`;
  } else if (pattern === 'beams') {
    const beamsWrapper = wrapperClass.replace('bg-white', 'bg-slate-950');
    html = `<div class="${beamsWrapper}">
    <div class="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3e3e3e,transparent)]"></div>
    <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
    <div class="relative z-10">
        <h1 class="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent text-5xl font-bold text-center">
            Beams
        </h1>
    </div>
</div>`;
  } else if (pattern === 'gradient') {
    const dir = document.getElementById('prop-gradient-dir').value;
    const from = document.getElementById('prop-gradient-from').value;
    const to = document.getElementById('prop-gradient-to').value;
    const useVia = document.getElementById('prop-use-via').checked;
    const via = document.getElementById('prop-gradient-via').value;

    // Force enable gradient toggle UI if simple update doesn't do it, 
    // but here we just read values. 
    // We assume user can access controls.

    let gradClasses = `bg-gradient-${dir} from-[${from}]`;
    if (useVia) gradClasses += ` via-[${via}]`;
    gradClasses += ` to-[${to}]`;

    // Remove bg-white from wrapper for gradient
    const gradientWrapper = wrapperClass.replace('bg-white', '');

    html = `<div class="${gradientWrapper} ${gradClasses}">
    <div class="relative z-10">
        <span class="text-white/80 text-5xl font-black uppercase tracking-widest select-none drop-shadow-sm">Gradient</span>
    </div>
</div>`;
  }

  // Auto-enable gradient controls if gradient pattern selected
  if (pattern === 'gradient') {
    const gradCheckbox = document.getElementById('prop-use-gradient');
    if (!gradCheckbox.checked) {
      gradCheckbox.checked = true;
      // Manually trigger simple UI update (not full updateComponent loop)
      document.getElementById('solid-bg-input').classList.add('hidden');
      document.getElementById('gradient-bg-input').classList.remove('hidden');
    }
  }

  document.getElementById('component-preview').innerHTML = html;
  updateCodeDisplay(html, 'w-full h-full', 'Background', '');
}

function buildSpinner() {
  const type = document.getElementById('spinner-type').value;
  const size = document.getElementById('spinner-size').value;
  const label = document.getElementById('spinner-label').value;
  const textColor = document.getElementById('prop-text-color').value;

  // Size Map
  const sizeMap = {
    'sm': 'w-4 h-4', 'md': 'w-8 h-8', 'lg': 'w-12 h-12', 'xl': 'w-16 h-16'
  };
  const sClass = sizeMap[size] || 'w-8 h-8';

  // Text Color
  const colorClass = `text-[${textColor}]`;

  let spinnerHtml = '';

  if (type === 'border') {
    spinnerHtml = `<div class="${sClass} rounded-full border-4 border-slate-200 border-t-current animate-spin ${colorClass}"></div>`;
  } else if (type === 'notch') {
    spinnerHtml = `<svg class="${sClass} animate-spin ${colorClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
</svg>`;
  } else if (type === 'dots') {
    spinnerHtml = `<div class="flex space-x-2 justify-center items-center ${colorClass}">
    <div class="${size === 'xl' ? 'h-4 w-4' : 'h-2 w-2'} bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></div>
    <div class="${size === 'xl' ? 'h-4 w-4' : 'h-2 w-2'} bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></div>
    <div class="${size === 'xl' ? 'h-4 w-4' : 'h-2 w-2'} bg-current rounded-full animate-bounce"></div>
</div>`;
  } else if (type === 'ping') {
    spinnerHtml = `<span class="relative flex ${sClass}">
  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75 ${colorClass}"></span>
  <span class="relative inline-flex rounded-full h-full w-full bg-current ${colorClass}"></span>
</span>`;
  }

  const wrapper = `<div class="flex flex-col items-center justify-center gap-3 p-10">
    ${spinnerHtml}
    ${label ? `<span class="text-sm font-medium text-slate-600">${label}</span>` : ''}
</div>`;

  document.getElementById('component-preview').innerHTML = wrapper;
  updateCodeDisplay(wrapper, '', 'Spinner', '');
}

function buildForm() {
  const type = document.getElementById('form-type').value;
  const label = document.getElementById('form-label').value;
  const placeholder = document.getElementById('form-placeholder').value;
  const state = document.getElementById('form-state').value;
  const icon = document.getElementById('form-icon').value;
  const helper = document.getElementById('form-helper').value;
  const isRequired = document.getElementById('form-required').checked;
  const isDisabled = document.getElementById('form-disabled').checked;

  // Shared Props
  const width = document.getElementById('prop-width').value;
  const rounded = document.getElementById('prop-rounded').value;
  const shadow = document.getElementById('prop-shadow').value; // Usually shadow-sm
  const px = document.getElementById('prop-px').value;
  const py = document.getElementById('prop-py').value;

  // State Classes
  let borderClass = 'border-slate-300 focus:border-blue-500 focus:ring-blue-500';
  let labelColor = 'text-slate-700';
  let iconColor = 'text-slate-400';

  if (state === 'error') {
    borderClass = 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500';
    labelColor = 'text-red-600';
    iconColor = 'text-red-500';
  } else if (state === 'success') {
    borderClass = 'border-green-300 text-green-900 placeholder-green-300 focus:border-green-500 focus:ring-green-500';
    labelColor = 'text-green-600';
    iconColor = 'text-green-500';
  }

  const disabledClass = 'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 disabled:ring-slate-200';
  const baseInputClass = `block ${width === 'w-auto' ? 'w-full' : width} ${rounded} border ${borderClass} px-${px} py-${py} ${shadow} sm:text-sm focus:outline-none focus:ring-1 ${disabledClass}`;

  let html = '';

  const labelHtml = label ? `<label class="block text-sm font-medium ${labelColor} mb-1">
    ${label}
    ${isRequired ? '<span class="text-red-500">*</span>' : ''}
</label>` : '';

  const helperHtml = helper ? `<p class="mt-1 text-xs text-slate-500">${helper}</p>` : '';
  const commonAttrs = `${isDisabled ? 'disabled' : ''} ${isRequired ? 'required' : ''}`;

  // Width wrapper
  const wrapperClass = width === 'w-full' ? 'w-full' : (width === 'w-auto' ? 'w-64' : width);

  if (type === 'input' || type === 'email' || type === 'password') {
    const hasIcon = icon && icon.trim() !== '';
    html = `<div class="${wrapperClass}">
    ${labelHtml}
    <div class="relative rounded-md shadow-sm">
        ${hasIcon ? `<div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <i class="fa-solid ${icon} ${iconColor} text-sm"></i>
        </div>` : ''}
        <input type="${type}" 
            class="${baseInputClass} ${hasIcon ? 'pl-10' : ''}" 
            placeholder="${placeholder}"
            ${state === 'error' ? 'aria-invalid="true"' : ''}
            ${commonAttrs}>
        ${state === 'error' ? `<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <i class="fa-solid fa-circle-exclamation text-red-500 text-sm"></i>
        </div>` : ''}
        ${state === 'success' ? `<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <i class="fa-solid fa-check text-green-500 text-sm"></i>
        </div>` : ''}
    </div>
    ${helperHtml}
    ${state === 'error' ? `<p class="mt-1 text-sm text-red-600">This field is required.</p>` : ''}
</div>`;
  } else if (type === 'textarea') {
    html = `<div class="${wrapperClass}">
    ${labelHtml}
    <div class="mt-1">
        <textarea rows="4" 
            class="${baseInputClass}" 
            placeholder="${placeholder}"
            ${commonAttrs}></textarea>
    </div>
    ${helperHtml}
</div>`;
  } else if (type === 'select') {
    html = `<div class="${wrapperClass}">
    ${labelHtml}
    <div class="mt-1">
        <select class="${baseInputClass}" ${commonAttrs}>
            <option>Option 1</option>
            <option>Option 2</option>
            <option>Option 3</option>
        </select>
    </div>
    ${helperHtml}
</div>`;
  } else if (type === 'checkbox') {
    html = `<div class="flex items-start">
    <div class="flex h-5 items-center">
        <input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50" ${commonAttrs}>
    </div>
    <div class="ml-3 text-sm">
        <label class="font-medium ${isDisabled ? 'text-slate-400' : 'text-slate-700'}">${label}${isRequired ? '<span class="text-red-500">*</span>' : ''}</label>
        ${helper ? `<p class="text-slate-500">${helper}</p>` : ''}
    </div>
</div>`;
  } else if (type === 'radio') {
    html = `<fieldset ${isDisabled ? 'disabled' : ''}>
    <legend class="sr-only">${label}</legend>
    <div class="space-y-4">
        <div class="flex items-center">
            <input id="push-everything" name="notification-method" type="radio" checked class="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50">
            <label for="push-everything" class="ml-3 block text-sm font-medium ${isDisabled ? 'text-slate-400' : 'text-slate-700'}">Everything</label>
        </div>
        <div class="flex items-center">
            <input id="push-email" name="notification-method" type="radio" class="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50">
            <label for="push-email" class="ml-3 block text-sm font-medium ${isDisabled ? 'text-slate-400' : 'text-slate-700'}">Same as email</label>
        </div>
    </div>
</fieldset>`;
  } else if (type === 'toggle') {
    html = `<div class="flex items-center justify-between ${isDisabled ? 'opacity-50 pointer-events-none' : ''}">
    <span class="flex flex-col">
        <span class="text-sm font-medium text-slate-900">${label}</span>
        ${helper ? `<span class="text-sm text-slate-500">${helper}</span>` : ''}
    </span>
    <button type="button" class="${state === 'normal' ? 'bg-slate-200' : 'bg-blue-600'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" role="switch" aria-checked="false">
        <span class="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
    </button>
</div>`;
  }

  document.getElementById('component-preview').innerHTML = html;
  updateCodeDisplay(html, '', label, '');
}

function buildAlert() {
  const type = document.getElementById('alert-type').value;
  const style = document.getElementById('alert-style').value;
  const title = document.getElementById('alert-title').value;
  const message = document.getElementById('alert-message').value;
  const dismissible = document.getElementById('alert-dismiss').checked;
  const showIcon = document.getElementById('alert-icon').checked;

  // Shared Props (Alert uses width/padding)
  const width = document.getElementById('prop-width').value;
  const px = document.getElementById('prop-px').value; // e.g. 4
  const py = document.getElementById('prop-py').value; // e.g. 4
  const roundedClass = document.getElementById('prop-rounded').value;
  const shadowClass = document.getElementById('prop-shadow').value;

  let colors = {};
  let iconClass = '';

  switch (type) {
    case 'success':
      colors = { light: 'bg-green-50 text-green-800 border-green-200', solid: 'bg-green-600 text-white border-transparent', border: 'border-green-500 text-green-700 bg-green-50' };
      iconClass = 'fa-circle-check';
      break;
    case 'warning':
      colors = { light: 'bg-yellow-50 text-yellow-800 border-yellow-200', solid: 'bg-yellow-500 text-white border-transparent', border: 'border-yellow-500 text-yellow-700 bg-yellow-50' };
      iconClass = 'fa-triangle-exclamation';
      break;
    case 'error':
      colors = { light: 'bg-red-50 text-red-800 border-red-200', solid: 'bg-red-600 text-white border-transparent', border: 'border-red-500 text-red-700 bg-red-50' };
      iconClass = 'fa-circle-xmark';
      break;
    case 'info':
    default:
      colors = { light: 'bg-blue-50 text-blue-800 border-blue-200', solid: 'bg-blue-600 text-white border-transparent', border: 'border-blue-500 text-blue-700 bg-blue-50' };
      iconClass = 'fa-circle-info';
      break;
  }

  let containerClass = `${width === 'w-auto' ? 'w-full' : width} ${roundedClass} ${shadowClass} px-${px} py-${py}`;
  if (style === 'border') {
    containerClass += ` border-l-4 ${colors.border}`;
  } else if (style === 'solid') {
    containerClass += ` ${colors.solid} border`;
  } else {
    containerClass += ` ${colors.light} border`;
  }

  if (style === 'solid') iconClass += ' text-white';
  else iconClass += ` text-${type === 'info' ? 'blue' : (type === 'success' ? 'green' : (type === 'warning' ? 'yellow' : 'red'))}-500`;

  const iconHtml = showIcon ? `<div class="flex-shrink-0 mr-3"><i class="fa-solid ${iconClass} text-lg"></i></div>` : '';
  const dismissHtml = dismissible ? `<div class="ml-auto pl-3"><div class="-mx-1.5 -my-1.5"><button type="button" class="inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${style === 'solid' ? 'hover:bg-white/20 focus:ring-white text-white' : `hover:bg-${type === 'info' ? 'blue' : (type === 'success' ? 'green' : (type === 'warning' ? 'yellow' : 'red'))}-100 text-${type === 'info' ? 'blue' : (type === 'success' ? 'green' : (type === 'warning' ? 'yellow' : 'red'))}-500`}"><span class="sr-only">Dismiss</span><i class="fa-solid fa-xmark text-sm"></i></button></div></div>` : '';

  let contentHtml = '';
  if (title && message) {
    contentHtml = `<div>
            <h3 class="text-sm font-medium ${style === 'solid' ? 'text-white' : `text-${type === 'info' ? 'blue' : (type === 'success' ? 'green' : (type === 'warning' ? 'yellow' : 'red'))}-800`}">${title}</h3>
            <div class="mt-2 text-sm ${style === 'solid' ? 'text-white/90' : `text-${type === 'info' ? 'blue' : (type === 'success' ? 'green' : (type === 'warning' ? 'yellow' : 'red'))}-700`}">
                <p>${message}</p>
            </div>
        </div>`;
  } else {
    contentHtml = `<div>
             <p class="text-sm font-medium ${style === 'solid' ? 'text-white' : `text-${type === 'info' ? 'blue' : (type === 'success' ? 'green' : (type === 'warning' ? 'yellow' : 'red'))}-800`}">${message || title}</p>
        </div>`;
  }

  const html = `<div class="${containerClass} flex items-start">
    ${iconHtml}
    ${contentHtml}
    ${dismissHtml}
</div>`;

  document.getElementById('component-preview').innerHTML = html;
  updateCodeDisplay(html, '', 'Alert', '');
}

function buildAvatar() {
  const size = document.getElementById('avatar-size').value;
  const shape = document.getElementById('avatar-shape').value;
  const status = document.getElementById('avatar-status').value;
  const src = document.getElementById('avatar-src').value;
  const initials = document.getElementById('avatar-initials').value;

  const sizeMap = { xs: 'h-6 w-6 text-xs', sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-12 w-12 text-base', xl: 'h-16 w-16 text-lg' };
  const shapeClass = shape === 'circle' ? 'rounded-full' : (shape === 'rounded' ? 'rounded-md' : 'rounded-none');

  const wrapper = `inline-block relative`;

  let imgHtml = '';
  if (src && src.length > 10) { // arbitrary check
    imgHtml = `<img class="${sizeMap[size].split(' ')[0]} ${sizeMap[size].split(' ')[1]} ${shapeClass} object-cover ring-2 ring-white" src="${src}" alt="Avatar">`;
  } else {
    imgHtml = `<span class="${sizeMap[size]} ${shapeClass} inline-flex items-center justify-center bg-slate-500 ring-2 ring-white">
        <span class="text-white font-medium leading-none uppercase">${initials}</span>
    </span>`;
  }

  let statusHtml = '';
  if (status !== 'none') {
    const statusColor = status === 'online' ? 'bg-green-400' : (status === 'busy' ? 'bg-red-400' : 'bg-slate-400');
    statusHtml = `<span class="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ${statusColor} ring-2 ring-white"></span>`;
  }

  const html = `<div class="${wrapper}">
    ${imgHtml}
    ${statusHtml}
</div>`;

  document.getElementById('component-preview').innerHTML = `<div class="p-10 flex justify-center">${html}</div>`;
  updateCodeDisplay(html, '', 'Avatar', '');
}

function buildBadge() {
  const text = document.getElementById('badge-text').value;
  const color = document.getElementById('badge-color').value;
  const size = document.getElementById('badge-size').value;
  const shape = document.getElementById('badge-shape').value;
  const hasDot = document.getElementById('badge-dot').checked;
  const removable = document.getElementById('badge-remove').checked;

  // Size Map
  const sizeMap = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-0.5 text-base'
  };

  // Shape
  const rounded = shape === 'pill' ? 'rounded-full' : 'rounded-md';

  // Color Logic (bg + text)
  // Map: Key = color name, Value = { bg, text, dot }
  const colors = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-800', dot: 'bg-blue-400', hover: 'hover:bg-blue-200 focus:bg-blue-500 focus:text-white' },
    gray: { bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-400', hover: 'hover:bg-gray-200 focus:bg-gray-500 focus:text-white' },
    red: { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-400', hover: 'hover:bg-red-200 focus:bg-red-500 focus:text-white' },
    green: { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-400', hover: 'hover:bg-green-200 focus:bg-green-500 focus:text-white' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-800', dot: 'bg-yellow-400', hover: 'hover:bg-yellow-200 focus:bg-yellow-500 focus:text-white' },
    indigo: { bg: 'bg-indigo-100', text: 'text-indigo-800', dot: 'bg-indigo-400', hover: 'hover:bg-indigo-200 focus:bg-indigo-500 focus:text-white' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-800', dot: 'bg-purple-400', hover: 'hover:bg-purple-200 focus:bg-purple-500 focus:text-white' },
    pink: { bg: 'bg-pink-100', text: 'text-pink-800', dot: 'bg-pink-400', hover: 'hover:bg-pink-200 focus:bg-pink-500 focus:text-white' }
  };

  const c = colors[color] || colors.blue;

  let dotHtml = '';
  if (hasDot) {
    dotHtml = `<svg class="-ml-0.5 mr-1.5 h-2 w-2 ${c.text}" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>`;
  }

  let removeHtml = '';
  if (removable) {
    removeHtml = `<button type="button" class="flex-shrink-0 ml-0.5 h-4 w-4 rounded-full inline-flex items-center justify-center text-${color}-400 hover:bg-${color}-200 focus:outline-none focus:bg-${color}-500 focus:text-white">
    <span class="sr-only">Remove</span>
    <svg class="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8"><path stroke-linecap="round" stroke-width="1.5" d="M1 1l6 6m0-6L1 7" /></svg>
</button>`;
  }

  const html = `<span class="inline-flex items-center ${sizeMap[size]} ${rounded} font-medium ${c.bg} ${c.text}">
    ${dotHtml}
    ${text}
    ${removeHtml}
</span>`;

  document.getElementById('component-preview').innerHTML = `<div class="p-10 flex justify-center">${html}</div>`;
  updateCodeDisplay(html, '', 'Badge', '');
}

function buildProgress() {
  const value = document.getElementById('progress-value').value;
  const color = document.getElementById('progress-color').value;
  const height = document.getElementById('progress-height').value;
  const striped = document.getElementById('progress-striped').checked;
  const animated = document.getElementById('progress-animated').checked;
  const label = document.getElementById('progress-label').checked;

  const hMap = { xs: 'h-1.5', sm: 'h-2.5', md: 'h-4', lg: 'h-6', xl: 'h-8' };

  // Color map
  const colorClass = `bg-${color}-600`;

  let barClasses = `h-full rounded-full ${colorClass}`;
  if (striped) {
    barClasses += ` bg-[image:linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]`;
  }
  if (animated && striped) {
    barClasses += ` animate-[progress-stripes_1s_linear_infinite]`;
    // Note: progress-stripes animation keyframes might not exist in default Tailwind. 
    // I will use 'animate-pulse' as fallback if striped is not animated.
  } else if (animated) {
    barClasses += ` animate-pulse`;
  }

  let labelHtml = '';
  if (label && ['md', 'lg', 'xl'].includes(height)) { // Only show label if bar is big enough
    const textSize = height === 'xl' ? 'text-sm' : 'text-xs';
    labelHtml = `<div class="text-right text-white font-medium ${textSize} pr-2 leading-none flex items-center justify-end h-full w-full">${value}%</div>`;
  }

  const html = `<div class="w-full bg-slate-200 rounded-full ${hMap[height]} overflow-hidden">
    <div class="${barClasses}" style="width: ${value}%">
        ${labelHtml}
    </div>
</div>`;

  document.getElementById('component-preview').innerHTML = `<div class="p-10 w-full max-w-md mx-auto">${html}</div>`;
  updateCodeDisplay(html, '', 'Progress', '');
}

function buildModal() {
  const title = document.getElementById('modal-title').value;
  const body = document.getElementById('modal-body').value;
  const size = document.getElementById('modal-size').value;
  const btnText = document.getElementById('modal-action').value;
  const showClose = document.getElementById('modal-close').checked;
  const showOverlay = document.getElementById('modal-overlay').checked;

  // Size Map
  const maxWidth = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-md',
    lg: 'sm:max-w-lg',
    xl: 'sm:max-w-xl'
  }[size] || 'sm:max-w-md';

  const overlayHtml = showOverlay ? `<div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>` : `<div class="fixed inset-0 transition-opacity"></div>`;

  const closeHtml = showClose ? `<div class="absolute top-0 right-0 hidden pt-4 pr-4 sm:block">
    <button type="button" class="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
        <span class="sr-only">Close</span>
        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
    </button>
</div>` : '';

  const html = `<div class="relative z-10" aria-modal="true">
  ${overlayHtml}

  <div class="fixed inset-0 z-10 overflow-y-auto">
    <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
      <div class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 w-full ${maxWidth}">
        ${closeHtml}
        <div class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-100 sm:mx-0 sm:h-10 sm:w-10">
              <svg class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
              <h3 class="text-base font-semibold leading-6 text-gray-900">${title}</h3>
              <div class="mt-2">
                <p class="text-sm text-gray-500">${body}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
          <button type="button" class="inline-flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 sm:ml-3 sm:w-auto">${btnText}</button>
          <button type="button" class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</div>`;

  // Render Preview
  // Note: Modal inside the component-preview might look odd if it's fixed.
  // I will override the styles slightly for preview to make it `absolute` instead of `fixed` so it stays inside preview box, or just use fixed if preview box allows.
  // However, `fixed` will break out of the container on the page.
  // Better: Allow `absolute` for preview, but code generator gives `fixed`.
  // I'll replace `fixed` with `absolute` just for the preview rendering, but `code` should keep `fixed`.

  const previewHtml = html.replace(/fixed inset-0/g, 'absolute inset-0');

  document.getElementById('component-preview').innerHTML = `<div class="relative h-96 w-full transform scale-90 origin-top">${previewHtml}</div>`;
  // Scale 90 to fit nicely
  updateCodeDisplay(html, '', 'Modal', '');
}

function buildBreadcrumb() {
  const rawItems = document.getElementById('breadcrumb-items').value;
  const items = rawItems.split(',').map(s => s.trim()).filter(s => s);
  const separator = document.getElementById('breadcrumb-sep').value;
  const style = document.getElementById('breadcrumb-style').value;

  let sepSvg = '';
  if (separator === 'slash') {
    sepSvg = `<svg class="h-5 w-5 flex-shrink-0 text-gray-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" /></svg>`;
  } else if (separator === 'chevron') {
    sepSvg = `<svg class="h-5 w-5 flex-shrink-0 text-gray-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" /></svg>`;
  } else if (separator === 'arrow') {
    sepSvg = `<svg class="h-5 w-5 flex-shrink-0 text-gray-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>`;
  }

  const wrapperClass = style === 'contained' ? 'flex rounded-md bg-white px-5 py-3 shadow border border-slate-200' : 'flex';
  const linkClass = style === 'underline' ? 'hover:text-gray-700 hover:underline' : 'hover:text-gray-700';

  let listHtml = '';
  items.forEach((item, idx) => {
    const isLast = idx === items.length - 1;
    const sHtml = (idx > 0) ? `<div class="flex items-center">${sepSvg}</div>` : '';
    const aHtml = isLast
      ? `<a href="#" class="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700" aria-current="page">${item}</a>`
      : `<a href="#" class="ml-4 text-sm font-medium text-gray-900 ${linkClass}">${item}</a>`;

    // First item (Home) often has different spacing if it's icon based, but here we assume text.
    // If idx 0, margin-left 4 is standard in TailwindUI but we can adjust.
    const content = (idx === 0)
      ? `<div><a href="#" class="text-gray-400 hover:text-gray-500"><i class="fa-solid fa-house flex-shrink-0"></i><span class="sr-only">Home</span></a></div>` // Use Home icon for first item? Or just text.
      // Let's use text for first item if user provided it.
      // Actually user string "Home" suggests text.
      : `<div class="flex items-center">${sHtml}${aHtml}</div>`;

    if (idx === 0) {
      listHtml += `<li>
    <div class="flex items-center">
        <a href="#" class="text-gray-900 hover:text-gray-500 ${linkClass}">
             ${item}
        </a>
    </div>
</li>`;
    } else {
      listHtml += `<li>
    ${content}
</li>`;
    }
  });

  const html = `<nav class="${wrapperClass}" aria-label="Breadcrumb">
  <ol role="list" class="flex items-center space-x-4">
    ${listHtml}
  </ol>
</nav>`;

  document.getElementById('component-preview').innerHTML = `<div class="p-10 flex justify-center">${html}</div>`;
  updateCodeDisplay(html, '', 'Breadcrumb', '');
}

function buildNavbar() {
  const logo = document.getElementById('navbar-logo').value;
  const linksRaw = document.getElementById('navbar-links').value;
  const links = linksRaw.split(',').map(s => s.trim()).filter(s => s);
  const cta = document.getElementById('navbar-cta').value;
  const style = document.getElementById('navbar-style').value;

  const isDark = style === 'dark';
  const bgClass = isDark ? 'bg-slate-900' : 'bg-white';
  const textClass = isDark ? 'text-white' : 'text-slate-900';
  const linkClass = isDark ? 'text-slate-300 hover:bg-slate-800 hover:text-white' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900';
  const borderClass = isDark ? 'border-slate-800' : 'border-slate-200';
  const mobileLinkClass = isDark ? 'text-slate-300 hover:bg-slate-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900';

  let linksHtml = '';
  let mobileLinksHtml = '';

  links.forEach(link => {
    linksHtml += `<a href="#" class="px-3 py-2 rounded-md text-sm font-medium ${linkClass}">${link}</a>`;
    mobileLinksHtml += `<a href="#" class="block rounded-md px-3 py-2 text-base font-medium ${mobileLinkClass}">${link}</a>`;
  });

  const ctaBtn = cta ? `<a href="#" class="ml-4 inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">${cta}</a>` : '';
  const mobileCta = cta ? `<div class="border-t ${isDark ? 'border-slate-700' : 'border-gray-200'} pb-3 pt-4"><div class="px-2"><a href="#" class="block rounded-md px-3 py-2 text-base font-medium ${isDark ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}">${cta}</a></div></div>` : '';

  let navContent = '';
  let mobileMenu = `
    <div class="md:hidden" id="mobile-menu">
      <div class="space-y-1 px-2 pb-3 pt-2 sm:px-3">
        ${mobileLinksHtml}
      </div>
      ${mobileCta}
    </div>`;

  if (style === 'centered') {
    navContent = `<div class="flex h-16 items-center justify-between">
      <div class="flex items-center">
        <div class="flex-shrink-0">
          <span class="text-xl font-bold ${textClass}">${logo}</span>
        </div>
      </div>
      <div class="hidden md:block">
        <div class="flex items-baseline space-x-4">
          ${linksHtml}
        </div>
      </div>
      <div class="flex items-center">
          ${ctaBtn}
          <div class="-mr-2 flex md:hidden ml-4">
            <button type="button" class="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none" aria-controls="mobile-menu" aria-expanded="false">
                <span class="sr-only">Open main menu</span>
                <i class="fa-solid fa-bars text-xl"></i>
            </button>
          </div>
      </div>
    </div>`;
  } else {
    // Simple (or Dark)
    navContent = `<div class="flex h-16 items-center justify-between">
      <div class="flex items-center">
        <div class="flex-shrink-0">
          <span class="text-xl font-bold ${textClass}">${logo}</span>
        </div>
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-4">
            ${linksHtml}
          </div>
        </div>
      </div>
      <div class="hidden md:block">
        <div class="ml-4 flex items-center md:ml-6">
            ${ctaBtn}
        </div>
      </div>
       <div class="-mr-2 flex md:hidden">
          <button type="button" class="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none" aria-controls="mobile-menu" aria-expanded="false">
            <span class="sr-only">Open main menu</span>
            <i class="fa-solid fa-bars text-xl"></i>
          </button>
        </div>
    </div>`;
  }

  // Combine
  const html = `<nav class="${bgClass} border-b ${borderClass}">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    ${navContent}
  </div>
  ${mobileMenu}
</nav>`;

  document.getElementById('component-preview').innerHTML = `<div class="w-full">${html}</div>`;
  updateCodeDisplay(html, '', 'Navbar', '');
}

function buildHero() {
  const headline = document.getElementById('hero-headline').value;
  const subtitle = document.getElementById('hero-sub').value;
  const btn1 = document.getElementById('hero-btn1').value;
  const btn2 = document.getElementById('hero-btn2').value;
  const layout = document.getElementById('hero-layout').value;

  let html = '';
  const btnsHtml = `<div class="mt-10 flex items-center gap-x-6 ${layout === 'center' ? 'justify-center' : ''}">
        <a href="#" class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">${btn1}</a>
        <a href="#" class="text-sm font-semibold leading-6 text-gray-900">${btn2} <span aria-hidden="true">→</span></a>
      </div>`;

  if (layout === 'center') {
    html = `<div class="bg-white px-6 py-24 sm:py-32 lg:px-8">
  <div class="mx-auto max-w-2xl text-center">
    <h2 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">${headline}</h2>
    <p class="mt-6 text-lg leading-8 text-gray-600">${subtitle}</p>
    ${btnsHtml}
  </div>
</div>`;
  } else if (layout === 'split') {
    html = `<div class="bg-white">
  <div class="relative isolate overflow-hidden bg-gradient-to-b from-indigo-100/20">
    <div class="mx-auto max-w-7xl pb-24 pt-10 sm:pb-32 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:py-40">
      <div class="px-6 lg:px-0 lg:pt-4">
        <div class="mx-auto max-w-2xl">
          <div class="max-w-lg">
            <h1 class="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">${headline}</h1>
            <p class="mt-6 text-lg leading-8 text-gray-600">${subtitle}</p>
            <div class="mt-10 flex items-center gap-x-6">
              <a href="#" class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">${btn1}</a>
              <a href="#" class="text-sm font-semibold leading-6 text-gray-900">${btn2} <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-20 sm:mt-24 md:mx-auto md:max-w-2xl lg:mx-0 lg:mt-0 lg:w-screen">
          <div class="bg-slate-200 rounded-xl shadow-xl ring-1 ring-gray-400/10 h-96 w-full flex items-center justify-center text-slate-400">
             <span class="text-lg font-medium">Image Placeholder</span>
          </div>
      </div>
    </div>
  </div>
</div>`;
  } else {
    // Left aligned (simple)
    html = `<div class="bg-white px-6 py-24 sm:py-32 lg:px-8">
  <div class="mx-auto max-w-4xl text-left">
    <h2 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">${headline}</h2>
    <p class="mt-6 text-lg leading-8 text-gray-600">${subtitle}</p>
    <div class="mt-10 flex items-center gap-x-6">
        <a href="#" class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">${btn1}</a>
        <a href="#" class="text-sm font-semibold leading-6 text-gray-900">${btn2} <span aria-hidden="true">→</span></a>
    </div>
  </div>
</div>`;
  }

  document.getElementById('component-preview').innerHTML = `<div class="w-full">${html}</div>`;
  updateCodeDisplay(html, '', 'Hero', '');
}

function buildFooter() {
  const copy = document.getElementById('footer-copy').value;
  const style = document.getElementById('footer-style').value;
  const social = document.getElementById('footer-social').checked;

  const isDark = style === 'dark';
  const bgClass = isDark ? 'bg-slate-900' : 'bg-white';
  const textClass = isDark ? 'text-slate-400' : 'text-gray-500';
  const headClass = isDark ? 'text-white' : 'text-gray-900';
  const hoverClass = isDark ? 'hover:text-white' : 'hover:text-gray-900';
  const borderClass = isDark ? 'border-slate-800' : 'border-gray-900/10';

  let socialHtml = '';
  if (social) {
    socialHtml = `<div class="flex space-x-6 md:order-2">
      <a href="#" class="${textClass} ${hoverClass}">
        <span class="sr-only">Facebook</span>
        <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clip-rule="evenodd" /></svg>
      </a>
      <a href="#" class="${textClass} ${hoverClass}">
        <span class="sr-only">Twitter</span>
        <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
      </a>
      <a href="#" class="${textClass} ${hoverClass}">
        <span class="sr-only">GitHub</span>
        <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" /></svg>
      </a>
    </div>`;
  }

  let contentHtml = '';
  if (style === 'columns') {
    const links = ['Solutions', 'Marketing', 'Analytics', 'Insights', 'Support', 'Pricing', 'Documentation', 'Guides', 'Company', 'About', 'Blog', 'Jobs', 'Legal', 'Claim', 'Privacy', 'Terms'];
    const cols = [];
    for (let i = 0; i < 4; i++) {
      const chunk = links.slice(i * 4, (i + 1) * 4);
      const lis = chunk.map(l => `<li><a href="#" class="text-sm leading-6 ${textClass} ${hoverClass}">${l}</a></li>`).join('');
      cols.push(`<div>
              <h3 class="text-sm font-semibold leading-6 ${headClass}">Section</h3>
              <ul role="list" class="mt-6 space-y-4">
                ${lis}
              </ul>
            </div>`);
    }

    contentHtml = `<div class="xl:grid xl:grid-cols-3 xl:gap-8">
      <div class="space-y-8">
        <span class="text-2xl font-bold ${headClass}">UIMAX</span>
        <p class="text-sm leading-6 ${textClass}">
          Making the world a better place through constructing elegant hierarchies.
        </p>
        ${socialHtml}
      </div>
      <div class="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
        <div class="md:grid md:grid-cols-2 md:gap-8">
            ${cols[0]}
            ${cols[1]}
        </div>
        <div class="md:grid md:grid-cols-2 md:gap-8">
            ${cols[2]}
            ${cols[3]}
        </div>
      </div>
    </div>
    <div class="mt-16 border-t ${borderClass} pt-8 sm:mt-20 lg:mt-24">
      <p class="text-xs leading-5 ${textClass}">${copy}</p>
    </div>`;
  } else {
    // Simple
    contentHtml = `<div class="md:flex md:items-center md:justify-between">
      ${socialHtml}
      <div class="mt-8 md:order-1 md:mt-0">
        <p class="text-center text-xs leading-5 ${textClass}">${copy}</p>
      </div>
    </div>`;
  }

  const html = `<footer class="${bgClass}" aria-labelledby="footer-heading">
  <h2 id="footer-heading" class="sr-only">Footer</h2>
  <div class="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
    ${contentHtml}
  </div>
</footer>`;

  document.getElementById('component-preview').innerHTML = `<div class="w-full">${html}</div>`;
  updateCodeDisplay(html, '', 'Footer', '');
}

function updateCodeDisplay(html, classString, innerContent, attributes) {
  const codeBlock = document.getElementById('code-output');
  let finalCode = '';

  if (currentModule === 'card') {
    if (explicitCodeMode === 'html' || explicitCodeMode === 'tailwind') {
      // For Card, just return the full HTML for now
      finalCode = html.trim();
    } else if (explicitCodeMode === 'react') {
      finalCode = `// React Card Component
export default function Card() {
  return (
    ${html.replace(/class=/g, 'className=').trim()}
  );
}`;
    } else if (explicitCodeMode === 'vue') {
      finalCode = `<template>
  ${html.trim()}
</template>`;
    } else if (explicitCodeMode === 'bootstrap') {
      // Basic Bootstrap Card Mapping
      let bsHtml = html
        .replace(/bg-white/g, 'bg-white')
        .replace(/overflow-hidden/g, 'overflow-hidden')
        .replace(/w-80/g, 'w-100') // Bootstrap uses full width usually in columns
        .replace(/flex flex-col/g, 'd-flex flex-column')
        .replace(/border-slate-200/g, 'border-light')
        .replace(/shadow-lg/g, 'shadow-lg')
        .replace(/rounded-xl/g, 'rounded-4')
        .replace(/p-5/g, 'p-4')
        .replace(/space-y-4/g, 'gap-3');

      // Use standard Bootstrap card classes
      bsHtml = `<div class="card w-100 border-light shadow-sm">
  ${document.getElementById('card-show-image').checked ? `<img src="${document.getElementById('card-image-url').value}" class="card-img-top" alt="..." style="height: 200px; object-fit: cover;">` : ''}
  <div class="card-body">
    <h5 class="card-title fw-bold text-dark">${document.getElementById('card-title').value}</h5>
    <p class="card-text text-muted small">${document.getElementById('card-desc').value}</p>
    <a href="#" class="btn btn-dark w-100">${document.getElementById('card-btn-text').value}</a>
  </div>
</div>`;
      finalCode = bsHtml;
    } else {
      finalCode = html.trim();
    }
  } else {
    // Button Logic (Existing)
    if (explicitCodeMode === 'html') {
      const prettyAttrs = attributes.trim() ? '\n    ' + attributes.trim() : '';
      finalCode = `<button 
    class="${classString}"${prettyAttrs}
>
    ${innerContent.trim()}
</button>`;
    }
    else if (explicitCodeMode === 'react') {
      finalCode = generateReactCode(classString, innerContent, attributes);
    }
    else if (explicitCodeMode === 'vue') {
      finalCode = generateVueCode(classString, innerContent, attributes);
    }
    else if (explicitCodeMode === 'bootstrap') {
      finalCode = generateBootstrapCode(innerContent, attributes);
    }
    else if (explicitCodeMode === 'tailwind') {
      finalCode = classString;
    }
    else if (explicitCodeMode === 'html-css') {
      finalCode = generateCssCode(innerContent, attributes);
    }
  }

  codeBlock.textContent = finalCode;

  // Trigger Prism highlighting
  if (window.Prism) {
    Prism.highlightElement(codeBlock);
  }
}

function generateCssCode(innerContent, attributes) {
  // Basic CSS Generation based on current inputs
  let css = [];

  // 1. Gather Shared Props
  const width = document.getElementById('prop-width').value;
  if (width === 'w-full') css.push('width: 100%;');
  else if (width === 'w-auto') css.push('width: auto;');
  else if (width === 'w-32') css.push('width: 8rem;');

  const px = document.getElementById('prop-px').value;
  const py = document.getElementById('prop-py').value;
  // Tailwind px-1 = 0.25rem = 4px.
  // Assuming base font 16px.
  css.push(`padding: ${py * 0.25}rem ${px * 0.25}rem;`);

  const rounded = document.getElementById('prop-rounded').value;
  const roundMap = { 'rounded-none': '0', 'rounded-md': '0.375rem', 'rounded-lg': '0.5rem', 'rounded-xl': '0.75rem', 'rounded-full': '9999px' };
  if (roundMap[rounded]) css.push(`border-radius: ${roundMap[rounded]};`);

  // Border
  const borderWidthVal = document.getElementById('prop-border-width').value; // 'border', 'border-0', 'border-2'
  const customBorder = document.getElementById('prop-border-custom').value;
  const borderColor = document.getElementById('prop-border-color').value;

  let bWidth = '0';
  if (customBorder && customBorder > 0) bWidth = `${customBorder}px`;
  else if (borderWidthVal === 'border') bWidth = '1px';
  else if (borderWidthVal === 'border-2') bWidth = '2px';

  if (bWidth !== '0') {
    css.push(`border: ${bWidth} solid ${borderColor};`);
  } else {
    css.push(`border: none;`);
  }

  // Shadow
  const shadow = document.getElementById('prop-shadow').value; // shadow-sm, shadow, shadow-lg
  if (shadow !== 'shadow-none') {
    // approx values
    if (shadow === 'shadow-sm') css.push('box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);');
    else if (shadow === 'shadow') css.push('box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);');
    else if (shadow === 'shadow-lg') css.push('box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05);');
  }

  // Font
  const fontSize = document.getElementById('prop-text-size').value; // text-sm etc
  const sizeMap = { 'text-xs': '0.75rem', 'text-sm': '0.875rem', 'text-base': '1rem', 'text-lg': '1.125rem', 'text-xl': '1.25rem' };
  if (sizeMap[fontSize]) css.push(`font-size: ${sizeMap[fontSize]};`);

  const fontWeight = document.getElementById('prop-font-weight').value;
  const weightMap = { 'font-normal': '400', 'font-medium': '500', 'font-bold': '700' };
  if (weightMap[fontWeight]) css.push(`font-weight: ${weightMap[fontWeight]};`);

  const textAlign = document.getElementById('prop-text-align').value; // text-left...
  if (textAlign) css.push(`text-align: ${textAlign.replace('text-', '')};`);

  // Color
  const textColor = document.getElementById('prop-text-color').value;
  css.push(`color: ${textColor};`);

  // Background
  if (currentModule === 'background') {
    // handle background patterns ??
    // for now just simple bg
  }

  const useGradient = document.getElementById('prop-use-gradient').checked;
  if (useGradient) {
    const dir = document.getElementById('prop-gradient-dir').value.replace('to-', '');
    const from = document.getElementById('prop-gradient-from').value;
    const to = document.getElementById('prop-gradient-to').value;
    const useVia = document.getElementById('prop-use-via').checked;
    const via = document.getElementById('prop-gradient-via').value;

    let dirCss = 'to right';
    if (dir === 'r') dirCss = 'to right';
    else if (dir === 'l') dirCss = 'to left';
    else if (dir === 'b') dirCss = 'to bottom';
    else if (dir === 't') dirCss = 'to top';
    else if (dir === 'br') dirCss = 'to bottom right';
    // ... simple mapping

    let stops = `${from}, ${to}`;
    if (useVia) stops = `${from}, ${via}, ${to}`;

    css.push(`background: linear-gradient(${dirCss}, ${stops});`);
  } else {
    const bg = document.getElementById('prop-bg-color').value;
    css.push(`background-color: ${bg};`);
  }

  // Layout Display
  if (currentModule === 'button') {
    css.push('display: inline-flex;');
    css.push('align-items: center;');
    css.push('justify-content: center;');
    if (textAlign === 'text-left') css[css.length - 1] = 'justify-content: flex-start;';
    if (textAlign === 'text-right') css[css.length - 1] = 'justify-content: flex-end;';
    css.push('cursor: pointer;');
    css.push('transition: all 0.2s;');
  } else if (currentModule === 'card') {
    css.push('display: flex;');
    css.push('flex-direction: column;');
    css.push('overflow: hidden;');
  }

  const cssString = css.join('\n  ');

  return `<style>
.custom-component {
  ${cssString}
}
</style>

<div class="custom-component"${attributes ? ' ' + attributes : ''}>
  ${innerContent.trim()}
</div>`;
}

function generateReactCode(classString, innerContent, attributes) {
  let jsxAttributes = attributes.replace(/aria-label/g, 'ariaLabel').trim();
  if (jsxAttributes) jsxAttributes = '\n      ' + jsxAttributes;

  const prettyClasses = classString.split(' ').join(' ');

  return `export default function Button() {
  return (
    <button 
      className="${prettyClasses}"${jsxAttributes}
    >
      ${innerContent.trim()}
    </button>
  );
}`;
}

function generateVueCode(classString, innerContent, attributes) {
  const prettyClasses = classString.split(' ').join(' ');
  const cleanAttrs = attributes.trim() ? '\n    ' + attributes.trim() : '';

  return `<template>
  <button 
    class="${prettyClasses}"${cleanAttrs}
  >
    ${innerContent.trim()}
  </button>
</template>

<script setup>
// Component logic
</script>`;
}

function generateBootstrapCode(innerContent, attributes) {
  // We need to re-read values to map to Bootstrap, as classString is Tailwind-specific
  const type = document.getElementById('prop-type').value;
  const textSize = document.getElementById('prop-text-size').value;
  const width = document.getElementById('prop-width').value;
  const rounded = document.getElementById('prop-rounded').value;
  const shadow = document.getElementById('prop-shadow').value;

  // Detailed colors
  const textColor = document.getElementById('prop-text-color').value;
  const bgColor = document.getElementById('prop-bg-color').value;
  const borderColor = document.getElementById('prop-border-color').value;
  const borderWidth = document.getElementById('prop-border-width').value;
  const useGradient = document.getElementById('prop-use-gradient').checked;

  let bsClasses = ['btn'];
  let styles = [];

  // Size Mappings
  if (textSize === 'text-xs') bsClasses.push('btn-sm', 'fs-6');
  if (textSize === 'text-sm') bsClasses.push('btn-sm');
  if (textSize === 'text-lg') bsClasses.push('btn-lg');

  // Width
  if (width === 'w-full') bsClasses.push('w-100');
  // For fixed width, we must use style
  if (width === 'w-32') styles.push('width: 128px');

  // Rounding
  if (rounded === 'rounded-none') bsClasses.push('rounded-0');
  if (rounded === 'rounded-full') bsClasses.push('rounded-pill');
  if (rounded === 'rounded-lg') bsClasses.push('rounded-3');

  // Shadow
  if (shadow !== 'shadow-none') bsClasses.push(shadow); // coincidentally similar names often work or safe fallback

  // Colors - Bootstrap relies on themes, so we use inline styles for the "Builder" arbitrary values
  styles.push(`color: ${textColor}`);

  if (useGradient) {
    const from = document.getElementById('prop-gradient-from').value;
    const to = document.getElementById('prop-gradient-to').value;
    styles.push(`background: linear-gradient(to right, ${from}, ${to})`);
    styles.push(`border: none`);
  } else {
    styles.push(`background-color: ${bgColor}`);
    // Border
    if (borderWidth !== 'border-0') {
      styles.push(`border-color: ${borderColor}`);
      let thickness = '1px';
      if (borderWidth === 'border-2') thickness = '2px';
      styles.push(`border-width: ${thickness}`);
      styles.push(`border-style: solid`);
    } else {
      styles.push(`border: none`);
    }
  }

  // Flex utilities (Bootstrap 5) to center content/icon
  bsClasses.push('d-flex', 'align-items-center', 'justify-content-center', 'gap-2');

  const cleanAttrs = attributes.trim() ? '\n    ' + attributes.trim() : '';
  const styleAttr = styles.length > 0 ? `\n    style="${styles.join('; ')}"` : '';

  return `<button 
    class="${bsClasses.join(' ')}"${styleAttr}${cleanAttrs}
>
    ${innerContent.trim()}
</button>`;
}

// Global functions
function copyCode() {
  const code = document.getElementById('code-output').textContent;
  navigator.clipboard.writeText(code).then(() => {
    showToast('Code copied to clipboard!', 'success');
  });
}

function setViewport(width) {
  const wrapper = document.getElementById('preview-wrapper');
  wrapper.style.width = width;

  // Get label from select
  const select = document.querySelector('select[onchange^="setViewport"]');
  const label = select ? select.options[select.selectedIndex].text : width;

  showToast(`Viewport switched to ${label}`, 'info');
}

// Toggle Dark/Light Preview Background
document.getElementById('toggle-bg').addEventListener('click', () => {
  const wrapper = document.getElementById('preview-wrapper');
  wrapper.classList.toggle('dark');

  // Toggle Icon
  const icon = document.querySelector('#toggle-bg i');
  if (wrapper.classList.contains('dark')) {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  } else {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  }
});

// ========================
// LIVE CANVAS LOGIC
// ========================

function initCanvasMode() {
  const preview = document.getElementById('component-preview');
  // If we already have a canvas, don't wipe it
  if (!preview.querySelector('#live-canvas-root')) {
    preview.innerHTML = `
        <div id="live-canvas-root" 
             class="min-h-[600px] w-full bg-white border-2 border-dashed border-slate-300 rounded-lg p-4 flex flex-col gap-4 relative transition-colors"
             ondrop="drop(event)" 
             ondragover="allowDrop(event)"
             oninput="exportCanvas()">
             <div class="pointer-events-none absolute inset-0 flex items-center justify-center text-slate-300 text-lg font-medium" id="canvas-placeholder">
                Drop items here to build your page
             </div>
        </div>
        `;
    updateCodeDisplay('', '', 'Canvas', '<!-- Drag items to generate code -->');
  }
}

function drag(ev) {
  ev.dataTransfer.setData("type", ev.target.dataset.type);
}

function allowDrop(ev) {
  ev.preventDefault();
  const root = document.getElementById('live-canvas-root');
  root.classList.add('border-blue-400', 'bg-blue-50/20');
}

function drop(ev) {
  ev.preventDefault();
  const root = document.getElementById('live-canvas-root');
  root.classList.remove('border-blue-400', 'bg-blue-50/20');

  // Hide placeholder
  const placeholder = document.getElementById('canvas-placeholder');
  if (placeholder) placeholder.classList.add('hidden');

  const type = ev.dataTransfer.getData("type");
  let html = '';

  switch (type) {
    case 'navbar':
      html = getCanvasNavbar();
      break;
    case 'hero':
      html = getCanvasHero();
      break;
    case 'features':
      html = getCanvasFeatures();
      break;
    case 'cta':
      html = getCanvasCTA();
      break;
    case 'footer':
      html = getCanvasFooter();
      break;
    case 'pricing':
      html = getCanvasPricing();
      break;
    case 'testimonials':
      html = getCanvasTestimonials();
      break;
    case 'team':
      html = getCanvasTeam();
      break;
    case 'contact':
      html = getCanvasContact();
      break;
    case 'faq':
      html = getCanvasFAQ();
      break;
  }

  if (html) {
    // Create wrapper for potential reordering/delete later
    const wrapper = document.createElement('div');
    wrapper.className = 'relative group';
    wrapper.innerHTML = `
            ${html}
            <div class="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 pointer-events-none transition-colors rounded-sm"></div>
            <button onclick="this.parentElement.remove()" class="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto hover:bg-red-600 z-50">
                <i class="fa-solid fa-trash-can text-xs"></i>
            </button>
        `;
    root.appendChild(wrapper);
    exportCanvas();
  }
}

function clearCanvas() {
  const root = document.getElementById('live-canvas-root');
  if (root) {
    root.innerHTML = `<div class="pointer-events-none absolute inset-0 flex items-center justify-center text-slate-300 text-lg font-medium" id="canvas-placeholder">
                Drop items here to build your page
             </div>`;
    updateCodeDisplay('', '', 'Canvas', '<!-- Drag items to generate code -->');
  }
}

function exportCanvas() {
  const root = document.getElementById('live-canvas-root');
  if (!root) return;

  // Clone to strip overlays
  const clone = root.cloneNode(true);
  // Remove placeholder and overlays
  const placeholder = clone.querySelector('#canvas-placeholder');
  if (placeholder) placeholder.remove();

  clone.querySelectorAll('.absolute').forEach(el => el.remove()); // Remove delete buttons/overlays

  // Get HTML
  let fullHtml = clone.innerHTML.replace(/contenteditable="true"/g, '').replace(/spellcheck="false"/g, '');

  // Clean up classes
  fullHtml = fullHtml.replace(/ondrop="drop\(event\)" ondragover="allowDrop\(event\)"/g, '').replace(/oninput="exportCanvas\(\)"/g, '');

  const page = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Page</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="bg-white">
    ${fullHtml}
</body>
</html>`;

  updateCodeDisplay(page.trim(), '', 'Full Page', '');
}

// Helpers for default components
function getCanvasNavbar() {
  return `<nav class="bg-white border-b border-gray-200">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 justify-between">
      <div class="flex">
        <div class="flex flex-shrink-0 items-center">
          <span class="text-xl font-bold text-slate-900" contenteditable="true" spellcheck="false">Brand</span>
        </div>
        <div class="hidden md:ml-6 md:flex md:space-x-8">
          <a href="#" class="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900" contenteditable="true" spellcheck="false">Home</a>
          <a href="#" class="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-gray-900" contenteditable="true" spellcheck="false">About</a>
          <a href="#" class="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-gray-900" contenteditable="true" spellcheck="false">Services</a>
        </div>
      </div>
      <div class="flex items-center">
        <a href="#" class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500" contenteditable="true" spellcheck="false">Action</a>
      </div>
    </div>
  </div>
</nav>`;
}

function getCanvasHero() {
  return `<div class="bg-white px-6 py-24 sm:py-32 lg:px-8">
  <div class="mx-auto max-w-2xl text-center">
    <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl" contenteditable="true" spellcheck="false">Build something amazing</h1>
    <p class="mt-6 text-lg leading-8 text-gray-600" contenteditable="true" spellcheck="false">Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat fugi.</p>
    <div class="mt-10 flex items-center justify-center gap-x-6">
      <a href="#" class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" contenteditable="true" spellcheck="false">Get started</a>
      <a href="#" class="text-sm font-semibold leading-6 text-gray-900" contenteditable="true" spellcheck="false">Learn more <span aria-hidden="true">→</span></a>
    </div>
  </div>
</div>`;
}

function getCanvasFeatures() {
  return `<div class="bg-white py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:text-center">
      <h2 class="text-base font-semibold leading-7 text-indigo-600" contenteditable="true" spellcheck="false">Deploy faster</h2>
      <p class="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl" contenteditable="true" spellcheck="false">Everything you need to deploy your app</p>
    </div>
    <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
      <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
        <div class="relative pl-16">
          <dt class="text-base font-semibold leading-7 text-gray-900" contenteditable="true" spellcheck="false">
            <div class="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600" contenteditable="false">
              <i class="fa-solid fa-cloud-arrow-up text-white"></i>
            </div>
            Push to deploy
          </dt>
          <dd class="mt-2 text-base leading-7 text-gray-600" contenteditable="true" spellcheck="false">Morbi viverra dui mi arcu sed. Tellus semper adipiscing suspendisse semper morbi.</dd>
        </div>
        <div class="relative pl-16">
          <dt class="text-base font-semibold leading-7 text-gray-900" contenteditable="true" spellcheck="false">
             <div class="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600" contenteditable="false">
              <i class="fa-solid fa-lock text-white"></i>
            </div>
            SSL certificates
          </dt>
          <dd class="mt-2 text-base leading-7 text-gray-600" contenteditable="true" spellcheck="false">Sit quis amet rutrum tellus ullamcorper ultricies libero dolor eget. Sem sodales gravida.</dd>
        </div>
      </dl>
    </div>
  </div>
</div>`;
}

function getCanvasCTA() {
  return `<div class="bg-white">
  <div class="mx-auto max-w-7xl py-24 sm:px-6 sm:py-32 lg:px-8">
    <div class="relative isolate overflow-hidden bg-gray-900 px-6 pt-16 shadow-2xl sm:rounded-3xl sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0">
      <svg viewBox="0 0 1024 1024" class="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:left-full sm:-ml-80 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:translate-y-0" aria-hidden="true">
        <circle cx="512" cy="512" r="512" fill="url(#759c1415-0410-454c-8f7c-9a820de03641)" fill-opacity="0.7" />
        <defs>
          <radialGradient id="759c1415-0410-454c-8f7c-9a820de03641">
            <stop stop-color="#7775D6" />
            <stop offset="1" stop-color="#E935C1" />
          </radialGradient>
        </defs>
      </svg>
      <div class="mx-auto max-w-md text-center lg:mx-0 lg:flex-auto lg:py-32 lg:text-left">
        <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl" contenteditable="true" spellcheck="false">Boost your productivity.<br>Start using our app today.</h2>
        <p class="mt-6 text-lg leading-8 text-gray-300" contenteditable="true" spellcheck="false">Ac euismod vel sit maecenas id pellentesque eu sed consectetur. Malesuada adipiscing sagittis vel nulla.</p>
        <div class="mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
          <a href="#" class="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" contenteditable="true" spellcheck="false">Get started</a>
          <a href="#" class="text-sm font-semibold leading-6 text-white" contenteditable="true" spellcheck="false">Learn more <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function getCanvasFooter() {
  return `<footer class="bg-white">
  <div class="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
    <div class="mt-8 md:order-1 md:mt-0">
      <p class="text-center text-xs leading-5 text-gray-500" contenteditable="true" spellcheck="false">&copy; 2024 Your Company, Inc. All rights reserved.</p>
    </div>
  </div>
</footer>`;
}
// New Components for Canvas
function getCanvasPricing() {
  return `<div class="bg-white py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-4xl text-center">
      <h2 class="text-base font-semibold leading-7 text-indigo-600" contenteditable="true" spellcheck="false">Pricing</h2>
      <p class="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl" contenteditable="true" spellcheck="false">Pricing plans for teams of all sizes</p>
    </div>
    <div class="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
        <!-- Tier 1 -->
      <div class="flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-gray-200 xl:p-10 lg:mt-8 lg:rounded-r-none">
        <div>
          <div class="flex items-center justify-between gap-x-4">
            <h3 id="tier-freelancer" class="text-lg font-semibold leading-8 text-gray-900" contenteditable="true" spellcheck="false">Freelancer</h3>
          </div>
          <p class="mt-4 text-sm leading-6 text-gray-600" contenteditable="true" spellcheck="false">The essentials to provide your best work for clients.</p>
          <p class="mt-6 flex items-baseline gap-x-1">
            <span class="text-4xl font-bold tracking-tight text-gray-900" contenteditable="true" spellcheck="false">$24</span>
            <span class="text-sm font-semibold leading-6 text-gray-600" contenteditable="true" spellcheck="false">/month</span>
          </p>
          <ul role="list" class="mt-8 space-y-3 text-sm leading-6 text-gray-600">
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">5 products</span></li>
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">Up to 1,000 subscribers</span></li>
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">Basic analytics</span></li>
          </ul>
        </div>
        <a href="#" aria-describedby="tier-freelancer" class="mt-8 block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" contenteditable="true" spellcheck="false">Buy plan</a>
      </div>
       <!-- Tier 2 -->
      <div class="flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-gray-200 xl:p-10 z-10 lg:scale-105 shadow-xl border-indigo-600 border-2">
        <div>
          <div class="flex items-center justify-between gap-x-4">
            <h3 id="tier-startup" class="text-lg font-semibold leading-8 text-indigo-600" contenteditable="true" spellcheck="false">Startup</h3>
            <span class="rounded-full bg-indigo-600/10 px-2.5 py-1 text-xs font-semibold leading-5 text-indigo-600" contenteditable="true" spellcheck="false">Most popular</span>
          </div>
          <p class="mt-4 text-sm leading-6 text-gray-600" contenteditable="true" spellcheck="false">A plan that scales with your rapidly growing business.</p>
          <p class="mt-6 flex items-baseline gap-x-1">
            <span class="text-4xl font-bold tracking-tight text-gray-900" contenteditable="true" spellcheck="false">$32</span>
            <span class="text-sm font-semibold leading-6 text-gray-600" contenteditable="true" spellcheck="false">/month</span>
          </p>
          <ul role="list" class="mt-8 space-y-3 text-sm leading-6 text-gray-600">
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">25 products</span></li>
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">Up to 10,000 subscribers</span></li>
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">Advanced analytics</span></li>
             <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">24-hour support response time</span></li>
          </ul>
        </div>
        <a href="#" aria-describedby="tier-startup" class="mt-8 block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" contenteditable="true" spellcheck="false">Buy plan</a>
      </div>
       <!-- Tier 3 -->
      <div class="flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-gray-200 xl:p-10 lg:mt-8 lg:rounded-l-none">
        <div>
          <div class="flex items-center justify-between gap-x-4">
            <h3 id="tier-enterprise" class="text-lg font-semibold leading-8 text-gray-900" contenteditable="true" spellcheck="false">Enterprise</h3>
          </div>
          <p class="mt-4 text-sm leading-6 text-gray-600" contenteditable="true" spellcheck="false">Dedicated support and infrastructure for your company.</p>
          <p class="mt-6 flex items-baseline gap-x-1">
            <span class="text-4xl font-bold tracking-tight text-gray-900" contenteditable="true" spellcheck="false">$48</span>
            <span class="text-sm font-semibold leading-6 text-gray-600" contenteditable="true" spellcheck="false">/month</span>
          </p>
          <ul role="list" class="mt-8 space-y-3 text-sm leading-6 text-gray-600">
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">Unlimited products</span></li>
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">Unlimited subscribers</span></li>
            <li class="flex gap-x-3"><i class="fa-solid fa-check text-indigo-600 h-6 w-5 flex-none mt-1"></i> <span contenteditable="true" spellcheck="false">Custom reporting tools</span></li>
          </ul>
        </div>
        <a href="#" aria-describedby="tier-enterprise" class="mt-8 block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" contenteditable="true" spellcheck="false">Buy plan</a>
      </div>
    </div>
  </div>
</div>`;
}

function getCanvasTestimonials() {
  return `<div class="bg-white py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-xl text-center">
      <h2 class="text-lg font-semibold leading-8 tracking-tight text-indigo-600" contenteditable="true" spellcheck="false">Testimonials</h2>
      <p class="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl" contenteditable="true" spellcheck="false">We have worked with thousands of amazing people</p>
    </div>
    <div class="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
      <div class="-mt-8 sm:-mx-4 sm:columns-2 sm:text-[0] lg:columns-3">
        <!-- Testimonial 1 -->
        <div class="pt-8 sm:inline-block sm:w-full sm:px-4">
          <figure class="rounded-2xl bg-gray-50 p-8 text-sm leading-6">
            <blockquote class="text-gray-900">
              <p contenteditable="true" spellcheck="false">“Laborum quis quam. Dolorum et ut quod quia. Voluptas numquam delectus nihil. Aut enim doloremque et ipsam.”</p>
            </blockquote>
            <figcaption class="mt-6 flex items-center gap-x-4">
              <div class="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 font-bold">L</div>
              <div contenteditable="true" spellcheck="false">
                <div class="font-semibold text-gray-900">Leslie Alexander</div>
                <div class="text-gray-600">@lesliealexander</div>
              </div>
            </figcaption>
          </figure>
        </div>
         <!-- Testimonial 2 -->
        <div class="pt-8 sm:inline-block sm:w-full sm:px-4">
          <figure class="rounded-2xl bg-gray-50 p-8 text-sm leading-6">
            <blockquote class="text-gray-900">
              <p contenteditable="true" spellcheck="false">“Aut reprehenderit voluptatem eum asperiores beatae id. Iure molestiae ipsam ut officia rem nulla blanditiis.”</p>
            </blockquote>
            <figcaption class="mt-6 flex items-center gap-x-4">
               <div class="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 font-bold">L</div>
               <div contenteditable="true" spellcheck="false">
                <div class="font-semibold text-gray-900">Lindsay Walton</div>
                <div class="text-gray-600">@lindsaywalton</div>
              </div>
            </figcaption>
          </figure>
        </div>
         <!-- Testimonial 3 -->
        <div class="pt-8 sm:inline-block sm:w-full sm:px-4">
          <figure class="rounded-2xl bg-gray-50 p-8 text-sm leading-6">
            <blockquote class="text-gray-900">
              <p contenteditable="true" spellcheck="false">“Voluptas quos itaque ipsam in voluptatem est. Iste eos blanditiis repudiandae. Earum deserunt enim.”</p>
            </blockquote>
            <figcaption class="mt-6 flex items-center gap-x-4">
              <div class="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 font-bold">T</div>
              <div contenteditable="true" spellcheck="false">
                <div class="font-semibold text-gray-900">Tom Cook</div>
                <div class="text-gray-600">@tomcook</div>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function getCanvasTeam() {
  return `<div class="bg-white py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:mx-0">
      <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl" contenteditable="true" spellcheck="false">Our team</h2>
      <p class="mt-6 text-lg leading-8 text-gray-600" contenteditable="true" spellcheck="false">Sit facilis neque ab nulla vel. Suspendisse leo massa, ac rhoncus nisl sed scelerisque.</p>
    </div>
    <ul role="list" class="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
      <li>
        <div class="h-56 w-56 rounded-full bg-slate-200 mx-auto flex items-center justify-center text-slate-400 text-3xl font-medium">L</div>
        <h3 class="mt-6 text-base font-semibold leading-7 tracking-tight text-gray-900 text-center" contenteditable="true" spellcheck="false">Leslie Alexander</h3>
        <p class="text-sm leading-6 text-gray-600 text-center" contenteditable="true" spellcheck="false">Co-Founder / CEO</p>
      </li>
      <li>
        <div class="h-56 w-56 rounded-full bg-slate-200 mx-auto flex items-center justify-center text-slate-400 text-3xl font-medium">M</div>
        <h3 class="mt-6 text-base font-semibold leading-7 tracking-tight text-gray-900 text-center" contenteditable="true" spellcheck="false">Michael Foster</h3>
        <p class="text-sm leading-6 text-gray-600 text-center" contenteditable="true" spellcheck="false">Co-Founder / CTO</p>
      </li>
      <li>
        <div class="h-56 w-56 rounded-full bg-slate-200 mx-auto flex items-center justify-center text-slate-400 text-3xl font-medium">D</div>
        <h3 class="mt-6 text-base font-semibold leading-7 tracking-tight text-gray-900 text-center" contenteditable="true" spellcheck="false">Dries Vincent</h3>
        <p class="text-sm leading-6 text-gray-600 text-center" contenteditable="true" spellcheck="false">Business Relations</p>
      </li>
    </ul>
  </div>
</div>`;
}

function getCanvasContact() {
  return `<div class="bg-white px-6 py-24 sm:py-32 lg:px-8">
  <div class="mx-auto max-w-2xl text-center">
    <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl" contenteditable="true" spellcheck="false">Contact sales</h2>
    <p class="mt-2 text-lg leading-8 text-gray-600" contenteditable="true" spellcheck="false">Aute magna irure deserunt veniam aliqua magna enim voluptate.</p>
  </div>
  <form action="#" method="POST" class="mx-auto mt-16 max-w-xl sm:mt-20">
    <div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
      <div>
        <label for="first-name" class="block text-sm font-semibold leading-6 text-gray-900" contenteditable="true" spellcheck="false">First name</label>
        <div class="mt-2.5">
          <input type="text" name="first-name" id="first-name" autocomplete="given-name" class="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6">
        </div>
      </div>
      <div>
        <label for="last-name" class="block text-sm font-semibold leading-6 text-gray-900" contenteditable="true" spellcheck="false">Last name</label>
        <div class="mt-2.5">
          <input type="text" name="last-name" id="last-name" autocomplete="family-name" class="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6">
        </div>
      </div>
      <div class="sm:col-span-2">
        <label for="email" class="block text-sm font-semibold leading-6 text-gray-900" contenteditable="true" spellcheck="false">Email</label>
        <div class="mt-2.5">
          <input type="email" name="email" id="email" autocomplete="email" class="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6">
        </div>
      </div>
      <div class="sm:col-span-2">
        <label for="message" class="block text-sm font-semibold leading-6 text-gray-900" contenteditable="true" spellcheck="false">Message</label>
        <div class="mt-2.5">
          <textarea name="message" id="message" rows="4" class="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"></textarea>
        </div>
      </div>
    </div>
    <div class="mt-10">
      <button type="button" class="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" contenteditable="true" spellcheck="false">Let's talk</button>
    </div>
  </form>
</div>`;
}

function getCanvasFAQ() {
  return `<div class="bg-white">
  <div class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
    <div class="mx-auto max-w-4xl divide-y divide-gray-900/10">
      <h2 class="text-2xl font-bold leading-10 tracking-tight text-gray-900" contenteditable="true" spellcheck="false">Frequently asked questions</h2>
      <dl class="mt-10 space-y-6 divide-y divide-gray-900/10">
        <div class="pt-6">
          <dt>
            <button type="button" class="flex w-full items-start justify-between text-left text-gray-900" aria-controls="faq-0" aria-expanded="false">
              <span class="text-base font-semibold leading-7" contenteditable="true" spellcheck="false">What's the best thing about Switzerland?</span>
              <span class="ml-6 flex h-7 items-center">
                <i class="fa-solid fa-plus h-6 w-6"></i>
              </span>
            </button>
          </dt>
          <dd class="mt-2 pr-12" id="faq-0">
            <p class="text-base leading-7 text-gray-600" contenteditable="true" spellcheck="false">I don't know, but the flag is a big plus.</p>
          </dd>
        </div>
        <div class="pt-6">
          <dt>
            <button type="button" class="flex w-full items-start justify-between text-left text-gray-900" aria-controls="faq-1" aria-expanded="false">
              <span class="text-base font-semibold leading-7" contenteditable="true" spellcheck="false">How do you make holy water?</span>
              <span class="ml-6 flex h-7 items-center">
                 <i class="fa-solid fa-plus h-6 w-6"></i>
              </span>
            </button>
          </dt>
          <dd class="mt-2 pr-12" id="faq-1">
            <p class="text-base leading-7 text-gray-600" contenteditable="true" spellcheck="false">You boil the hell out of it.</p>
          </dd>
        </div>
      </dl>
    </div>
  </div>
</div>`;
}
window.addEventListener('load', () => {
  setCodeMode('html');

  // Initialize segmented controls visual state based on default select values
  document.querySelectorAll('.segmented-control-container').forEach(container => {
    const selectId = container.dataset.target;
    const select = document.getElementById(selectId);
    if (select) {
      const val = select.value;
      // Find button with this value
      const btn = container.querySelector(`[data-value="${val}"]`);
      if (btn) {
        setActiveSegment(btn);
      }
    }
  });

  // Accordion Logic
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const icon = header.querySelector('i'); // Generic 'i' selector often safer if classes change

      // Toggle
      content.classList.toggle('hidden');

      // Rotate icon
      if (icon) {
        if (content.classList.contains('hidden')) {
          icon.style.transform = 'rotate(0deg)';
        } else {
          icon.style.transform = 'rotate(180deg)';
        }
      }
    });
  });
});

// Segmented Control Logic
function setSegment(btn) {
  const container = btn.closest('.segmented-control-container');
  if (!container) return;

  // 1. Visual Update
  setActiveSegment(btn);

  // 2. Data Update
  const selectId = container.dataset.target;
  const value = btn.dataset.value;
  const select = document.getElementById(selectId);

  if (select) {
    select.value = value;
    updateComponent();
  }
}

function setActiveSegment(activeBtn) {
  const container = activeBtn.parentElement;
  // Reset all siblings
  Array.from(container.children).forEach(child => {
    child.classList.remove('bg-white', 'text-slate-900', 'shadow-sm', 'font-medium', 'ring-1', 'ring-black/5');
    child.classList.add('text-slate-500', 'hover:text-slate-700');
  });
  // Set active
  activeBtn.classList.remove('text-slate-500', 'hover:text-slate-700');
  activeBtn.classList.add('bg-white', 'text-slate-900', 'shadow-sm', 'font-medium', 'ring-1', 'ring-black/5');
}

// TOAST SYSTEM
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');

  const bg = type === 'success' ? 'bg-emerald-600' : (type === 'error' ? 'bg-red-600' : 'bg-slate-900');
  const icon = type === 'success' ? 'fa-circle-check' : (type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info');

  toast.className = `${bg} text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-toast-in pointer-events-auto cursor-pointer mb-2 min-w-[200px] border border-white/10`;
  toast.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <span class="text-sm font-bold tracking-tight">${message}</span>
    `;

  container.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.classList.replace('animate-toast-in', 'animate-toast-out');
    setTimeout(() => toast.remove(), 300);
  }, 3000);

  toast.onclick = () => {
    toast.classList.replace('animate-toast-in', 'animate-toast-out');
    setTimeout(() => toast.remove(), 300);
  };
}

// PRESET SYSTEM
function applyPreset(name) {
  if (currentModule !== 'button') {
    showToast('Presets currently only for Buttons', 'error');
    return;
  }

  const controls = {
    'primary': { bg: '#2563eb', text: '#ffffffff', rounded: 'rounded-lg', border: 'border-0', grad: false, shadow: 'shadow-lg shadow-blue-500/20' },
    'secondary': { bg: '#1e293b', text: '#ffffffff', rounded: 'rounded-lg', border: 'border-0', grad: false, shadow: 'shadow-sm' },
    'outline': { bg: '#ffffff', text: '#334155', rounded: 'rounded-lg', border: 'border', borderColor: '#e2e8f0', grad: false },
    'success': { bg: '#10b981', text: '#ffffffff', rounded: 'rounded-full', border: 'border-0', grad: false }
  };

  const p = controls[name];
  if (!p) return;

  // Set values
  if (p.bg) document.getElementById('prop-bg-color').value = p.bg.substring(0, 7);
  if (p.text) document.getElementById('prop-text-color').value = p.text.substring(0, 7);
  if (p.rounded) document.getElementById('prop-rounded').value = p.rounded;
  if (p.border) document.getElementById('prop-border-width').value = p.border;
  if (p.borderColor) document.getElementById('prop-border-color').value = p.borderColor;
  if (p.grad !== undefined) document.getElementById('prop-use-gradient').checked = p.grad;
  if (p.shadow) document.getElementById('prop-shadow').value = p.shadow;

  // Update segmented control visuals manually or via triggering their logic
  syncSegmentedControls();

  updateComponent();
  showToast(`Applied ${name} style!`, 'success');
}

function syncSegmentedControls() {
  document.querySelectorAll('.segmented-control-container').forEach(container => {
    const selectId = container.dataset.target;
    const select = document.getElementById(selectId);
    if (select) {
      const val = select.value;
      const btn = container.querySelector(`[data-value="${val}"]`);
      if (btn) setActiveSegment(btn);
    }
  });
}
