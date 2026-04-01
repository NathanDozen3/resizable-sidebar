wp.domReady(() => {
	const styleTag = document.createElement('style');
	document.head.appendChild(styleTag);

	// Load saved width on start
	const savedWidth = localStorage.getItem('gutenberg-sidebar-width');
	if (savedWidth) {
		applyWidth(savedWidth);
	}

	function applyWidth(width) {
		styleTag.innerHTML = `
			.interface-interface-skeleton__sidebar,
			.interface-complementary-area,
			.interface-complementary-area__fill {
				width: ${width}px !important;
				max-width: ${width}px !important;
				flex-basis: ${width}px !important;
			}
		`;
	}

	const initResize = () => {
		const sidebar = document.querySelector('.interface-interface-skeleton__sidebar');
		// Only add handle if sidebar exists and doesn't already have one
		if (sidebar && !document.getElementById('sidebar-resizer-handle')) {
			const handle = document.createElement('div');
			handle.id = 'sidebar-resizer-handle';
			
			Object.assign(handle.style, {
				width: '6px',
				cursor: 'col-resize',
				position: 'absolute',
				left: '-3px', // Center the hit area over the border
				top: '0',
				bottom: '0',
				zIndex: '99999',
				transition: 'background 0.2s'
			});

			// Visual feedback on hover
			handle.onmouseover = () => handle.style.background = 'rgba(30, 144, 255, 0.3)';
			handle.onmouseout = () => handle.style.background = 'transparent';

			sidebar.appendChild(handle);

			handle.addEventListener('mousedown', (e) => {
				e.preventDefault();
				document.addEventListener('mousemove', resize);
				document.addEventListener('mouseup', stopResize);
				document.body.style.cursor = 'col-resize';
			});
		}
	};

	const resize = (e) => {
		const newWidth = window.innerWidth - e.clientX;
		if (newWidth > 280 && newWidth < 1000) {
			applyWidth(newWidth);
			localStorage.setItem('gutenberg-sidebar-width', newWidth);
		}
	};

	const stopResize = () => {
		document.removeEventListener('mousemove', resize);
		document.body.style.cursor = 'default';
	};

	// The fixed MutationObserver
	const observer = new MutationObserver(() => {
		initResize();
	});

	observer.observe(document.body, { 
		childList: true, 
		subtree: true 
	});
});