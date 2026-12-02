// ==UserScript==
// @name               Scribd Downloader & Unblur
// @name:ar            تحميل وإلغاء تغبيش Scribd
// @name:de            Scribd Downloader & Entschärfer
// @name:es            Descargador y Desenfoque de Scribd
// @name:fr            Téléchargeur et Déflouteur Scribd
// @name:hi            Scribd डाउनलोडर और अनब्लर
// @name:id            Pengunduh & Penghilang Blur Scribd
// @name:it            Downloader e Rimozione Sfocatura Scribd
// @name:ja            Scribd ダウンローダー＆ぼかし解除
// @name:ko            Scribd 다운로더 및 블러 제거
// @name:nl            Scribd Downloader & Vervaging Verwijderen
// @name:pl            Pobieranie i Usuwanie Rozmycia ze Scribd
// @name:pt-BR         Baixador e Removedor de Desfoque do Scribd
// @name:ru            Скачивание и снятие размытия со Scribd
// @name:tr            Scribd İndirici ve Bulanıklık Kaldırıcı
// @name:vi            Trình Tải Xuống & Xóa Mờ Scribd
// @name:zh-CN         Scribd 下载器与去模糊工具
// @name:zh-TW         Scribd 下載器與去模糊工具
// @namespace          https://greasyfork.org/en/users/1622606-washingpizza
// @version            1.0
// @description        Download documents from Scribd automatically, unblur pages, and remove ads.
// @description:ar     تحميل المستندات من Scribd تلقائيًا، وإلغاء تغبيش الصفحات، وإزالة الإعلانات.
// @description:de     Dokumente von Scribd automatisch herunterladen, Seiten entschärfen und Werbung entfernen.
// @description:es     Descarga documentos de Scribd automáticamente, desenfoca páginas y elimina anuncios.
// @description:fr     Téléchargez automatiquement des documents depuis Scribd, défloutez les pages et supprimez les publicités.
// @description:hi     Scribd से दस्तावेज़ स्वचालित रूप से डाउनलोड करें, पृष्ठों को अनब्लर करें और विज्ञापन हटाएं।
// @description:id     Unduh dokumen dari Scribd secara otomatis, hilangkan blur halaman, dan hapus iklan.
// @description:it     Scarica automaticamente i documenti da Scribd, rimuovi la sfocatura dalle pagine ed elimina le pubblicità.
// @description:ja     Scribdからドキュメントを自動ダウンロードし、ページのぼかしを解除して広告を削除します。
// @description:ko     Scribd에서 문서를 자동으로 다운로드하고, 페이지 블러를 제거하며, 광고를 차단합니다.
// @description:nl     Download automatisch documenten van Scribd, verwijder vervaging op pagina's en blokkeer advertenties.
// @description:pl     Automatycznie pobieraj dokumenty ze Scribd, usuwaj rozmycie stron i blokuj reklamy.
// @description:pt-BR  Baixe documentos do Scribd automaticamente, remova o desfoque das páginas e elimine anúncios.
// @description:ru     Автоматическое скачивание документов со Scribd, снятие размытия со страниц и удаление рекламы.
// @description:tr     Scribd'den belgeleri otomatik olarak indirin, sayfa bulanıklığını kaldırın ve reklamları engelleyin.
// @description:vi     Tự động tải xuống tài liệu từ Scribd, làm rõ các trang bị mờ và xóa quảng cáo.
// @description:zh-CN  自动从 Scribd 下载文档、解除页面模糊并移除广告。
// @description:zh-TW  自動從 Scribd 下載文件、解除頁面模糊並移除廣告。
// @author             washingpizza
// @match              *://*.scribd.com/*
// @icon               https://www.scribd.com/favicon.ico
// @grant              GM_addStyle
// @run-at             document-idle
// @license            MIT
// @compatible         chrome
// @compatible         firefox
// @compatible         edge
// @compatible         opera
// @compatible         safari
// @compatible         brave
// @downloadURL https://update.greasyfork.org/scripts/600844/Scribd%20Downloader%20%20Unblur.user.js
// @updateURL https://update.greasyfork.org/scripts/600844/Scribd%20Downloader%20%20Unblur.meta.js
// ==/UserScript==

(function () {
    'use strict';

    const SVG_DOWNLOAD = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>';
    const SVG_CHECK = '<svg class="checkmark" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"></path></svg>';

    const css = "@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');#btn{position:fixed!important;bottom:30px!important;right:30px!important;z-index:999999!important;background:#098647!important;color:#fff!important;border:none!important;padding:14px 24px!important;border-radius:6px!important;font-size:15px!important;font-weight:700!important;cursor:pointer!important;box-shadow:0 4px 12px rgba(9,134,71,.4)!important;font-family:'Roboto',-apple-system,sans-serif!important;display:flex!important;align-items:center!important;gap:8px!important;transition:all .2s ease!important;text-decoration:none!important;}#btn:hover{background:#076d3a!important;transform:translateY(-2px)!important;box-shadow:0 6px 16px rgba(9,134,71,.5)!important;}#btn:active{transform:translateY(0)!important;box-shadow:0 2px 6px rgba(9,134,71,.4)!important;}#popup{position:fixed!important;top:0!important;left:0!important;width:100%!important;height:100%!important;background:rgba(10,10,26,.9)!important;backdrop-filter:blur(8px)!important;z-index:9999999!important;display:flex!important;justify-content:center!important;align-items:center!important;opacity:0;visibility:hidden;transition:all .3s ease!important;}#popup.show{opacity:1!important;visibility:visible!important;}#popup-content{background:#fff!important;padding:35px 40px!important;border-radius:12px!important;max-width:400px!important;width:90%!important;text-align:center!important;box-shadow:0 15px 40px rgba(0,0,0,.4)!important;transform:scale(.9);transition:transform .3s cubic-bezier(.175,.885,.32,1.275)!important;font-family:'Roboto',-apple-system,sans-serif!important;}#popup.show #popup-content{transform:scale(1)!important;}#popup h2{margin:0 0 10px 0!important;font-size:22px!important;font-weight:700!important;color:#333!important;}#progress-text{color:#444!important;font-size:17px!important;font-weight:600!important;margin:20px 0 10px 0!important;}.icon-wrapper{height:60px;display:flex;justify-content:center;align-items:center;margin-bottom:15px;position:relative;}.circle{width:50px;height:50px;border-radius:50%;border:4px solid #e0e0e0;border-top-color:#098647;animation:spin 1s linear infinite;position:absolute;transition:all .4s ease;}.checkmark{position:absolute;width:24px;height:24px;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;fill:none;stroke-dasharray:50;stroke-dashoffset:50;opacity:0;transform:scale(.5);transition:opacity .2s ease;}.show-check .circle{animation:none;border-color:#098647;background-color:#098647;transform:rotate(0deg);}.show-check .checkmark{opacity:1;transform:scale(1);animation:drawCheck .4s ease forwards .2s;}@keyframes spin{to{transform:rotate(360deg);}}@keyframes drawCheck{to{stroke-dashoffset:0;}}[data-radix-menu-content],[data-e2e='format-button'],[class*='DropdownContent-module_wrapper'],[class*='splitdropdownbutton__menuIndicator']{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;}@media print{.toolbar_top,.toolbar_bottom,.toolbar_drop,#btn,#popup,.b_tl,.b_tr,.b_br,.b_bl,.b_t,.b_r,.b_b,.b_l,.between_page_ads,.between_page_portal_root,.page_missing,.promo_wrapper{display:none!important;}body,html,.document_container,.outer_page_container,.auto__embeds_new_show{height:auto!important;overflow:visible!important;margin:0!important;padding:0!important;background:#fff!important;position:static!important;}@page{margin:0;}.outer_page,.page{page-break-after:always!important;break-after:page!important;page-break-inside:avoid!important;break-inside:avoid!important;margin:0 auto!important;padding:0!important;position:relative!important;box-shadow:none!important;border:none!important;overflow:hidden!important;box-sizing:border-box!important;clear:both!important;float:none!important;}}";

    if (typeof GM_addStyle !== 'undefined') {
        GM_addStyle(css);
    } else {
        const s = document.createElement('style');
        s.textContent = css;
        document.head.appendChild(s);
    }

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    function getDocId() {
        const m = window.location.href.match(/(?:document|doc|embeds|read|presentation)\/(\d+)/);
        return m ? m[1] : null;
    }

    function downloadPdf() {
        const id = getDocId();
        if (!id) return;
        const url = `https://www.scribd.com/embeds/${id}/content?sd_auto_download=1&return_url=${encodeURIComponent(window.location.href)}`;
        window.location.href = url;
    }

    function createPopup() {
        let p = document.getElementById('popup');
        if (p) p.remove();
        p = document.createElement('div');
        p.id = 'popup';
        p.innerHTML = `
            <div id="popup-content">
                <div class="icon-wrapper" id="icon-wrapper">
                    <div class="circle"></div>
                    ${SVG_CHECK}
                </div>
                <h2 id="status-title">Downloading PDF</h2>
                <div id="progress-text">Initializing...</div>
            </div>
        `;
        document.body.appendChild(p);
        requestAnimationFrame(() => p.classList.add('show'));
        return {
            update: (msg) => {
                const t = document.getElementById('progress-text');
                if (t && msg) t.textContent = msg;
            },
            success: () => {
                const icon = document.getElementById('icon-wrapper');
                if (icon) icon.classList.add('show-check');
                const title = document.getElementById('status-title');
                if (title) title.textContent = "Complete!";
                const t = document.getElementById('progress-text');
                if (t) t.textContent = "Saved successfully.";
            },
            close: () => {
                p.classList.remove('show');
                setTimeout(() => p.remove(), 400);
            }
        };
    }

    function replaceDownloadButtons() {
        const id = getDocId();
        if (!id) return;

        document.querySelectorAll('[data-radix-menu-content], [data-e2e="format-button"], [class*="DropdownContent-module_wrapper"]').forEach(el => el.remove());

        const splitBtn = document.querySelector('button[data-e2e="multi-format-download-button"], [class*="splitdropdownbutton__root"]');
        if (splitBtn && !splitBtn.dataset.replaced) {
            const newBtn = splitBtn.cloneNode(true);
            newBtn.dataset.replaced = 'true';
            newBtn.removeAttribute('id');
            newBtn.removeAttribute('aria-haspopup');
            newBtn.removeAttribute('aria-expanded');
            newBtn.removeAttribute('data-state');

            const label = newBtn.querySelector('.splitdropdownbutton__label, [class*="splitdropdownbutton__label"]');
            if (label) {
                label.style.borderRadius = '6px';
                const textSpan = Array.from(label.children).find(c => c.tagName === 'SPAN' && !c.className.includes('Icon'));
                if (textSpan) {
                    textSpan.textContent = 'Download PDF';
                } else {
                    label.textContent = 'Download PDF';
                }
            }
            const indicator = newBtn.querySelector('.splitdropdownbutton__menuIndicator, [class*="splitdropdownbutton__menuIndicator"]');
            if (indicator) indicator.remove();

            newBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                downloadPdf();
            };
            splitBtn.replaceWith(newBtn);
        }

        const freeBtns = Array.from(document.querySelectorAll('a, button')).filter(el =>
            !el.dataset.replaced && el.textContent && el.textContent.includes('Download free for 30 days')
        );
        freeBtns.forEach(btn => {
            const newBtn = btn.cloneNode(true);
            newBtn.dataset.replaced = 'true';
            newBtn.removeAttribute('href');

            const childSpan = newBtn.querySelector('[class*="ButtonCore-module_children"]');
            if (childSpan) {
                childSpan.textContent = 'Download PDF';
            } else {
                newBtn.textContent = 'Download PDF';
            }

            newBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                downloadPdf();
            };
            btn.replaceWith(newBtn);
        });
    }

    function initMain() {
        replaceDownloadButtons();

        if (document.getElementById('btn')) return;
        const id = getDocId();
        if (!id) return;

        const btn = document.createElement('a');
        btn.id = 'btn';
        btn.href = '#';
        btn.innerHTML = `${SVG_DOWNLOAD} Download PDF`;
        btn.onclick = (e) => {
            e.preventDefault();
            downloadPdf();
        };
        document.body.appendChild(btn);
    }

    let isUpdatingButtons = false;
    const fastObserver = new MutationObserver(() => {
        if (!isUpdatingButtons) {
            isUpdatingButtons = true;
            requestAnimationFrame(() => {
                replaceDownloadButtons();
                isUpdatingButtons = false;
            });
        }
    });

    fastObserver.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    setInterval(() => {
        const r = e => document.querySelectorAll(e).forEach(t => t.remove());
        r('.promo, .page-blur-promo-overlay, .page_missing_explanation_inner, .autogen_class_views_read2_page_blur_promo, .page_blur_promo, .ad-container, .wrapper_ad, .ad_unit, .ad_slot, .google-auto-placed, .js-ad_unit');

        document.querySelectorAll('.outer_page, .page').forEach(e => {
            e.classList.remove('blurred_page', 'only_ie6_border');
        });
        document.querySelectorAll('.page-blur-promo').forEach(e => e.classList.remove('page-blur-promo'));

        document.querySelectorAll('.absimg').forEach(e => {
            e.style.opacity = '1.0';
            e.style.visibility = 'visible';
            const orig = e.getAttribute('orig');
            if (orig && e.src !== orig) {
                e.src = orig;
            }
        });

        document.querySelectorAll('.text_layer').forEach(e => {
            e.style.color = '#000';
            e.style.textShadow = '0px 0px 0px #000';
        });
        document.querySelectorAll('.autogen_class_views_pdfs_page_blur_promo').forEach(e => e.style.display = 'none');

        replaceDownloadButtons();
    }, 1000);

    async function processEmbed() {
        const ui = createPopup();
        ui.update('Starting task...');

        const inject = document.createElement('script');
        inject.textContent = `
            try {
                if (window.docManager) {
                    window.docManager._removeUnusedPages = function() {};
                    if (window.docManager.pages) {
                        const p = window.docManager.pages;
                        for (let k in p) {
                            if (p.hasOwnProperty(k)) {
                                p[k].remove = function() {};
                                if (!p[k].innerPageElem && !p[k].currentlyLoading) {
                                    try { p[k].load(); } catch(e) {}
                                }
                            }
                        }
                    }
                }
            } catch(err) {}
        `;
        document.body.appendChild(inject);

        await sleep(500);

        let totalPages = document.querySelectorAll('.outer_page, .page').length || 1;
        let loadedPages = 0;
        let displayPages = 0;
        let retries = 0;

        while ((displayPages < totalPages || loadedPages < totalPages) && retries < 150) {
            totalPages = document.querySelectorAll('.outer_page, .page').length || 1;
            loadedPages = document.querySelectorAll('.newpage').length;
            loadedPages = Math.min(loadedPages, totalPages);

            if (loadedPages === totalPages) {
                if (displayPages < totalPages) {
                    displayPages += Math.max(1, Math.ceil((totalPages - displayPages) / 4));
                }
            } else {
                if (displayPages < loadedPages) {
                    displayPages += Math.max(1, Math.ceil((loadedPages - displayPages) / 4));
                } else if (displayPages < totalPages) {
                    if (Math.random() > 0.4) displayPages++;
                }
            }

            displayPages = Math.min(displayPages, totalPages);
            ui.update(`Loading Page ${displayPages} of ${totalPages}`);
            await sleep(40);
            retries++;

            if (loadedPages === totalPages && displayPages === totalPages) break;
        }

        ui.update(`Loading Page ${totalPages} of ${totalPages}`);

        const injectImgs = document.createElement('script');
        injectImgs.textContent = `
            try {
                if (window.docManager && window.docManager.pages) {
                    const p = window.docManager.pages;
                    for (let k in p) {
                        if (p.hasOwnProperty(k)) {
                            try {
                                if (!p[k]._imagesTurnedOn && p[k].turnOnImages) p[k].turnOnImages();
                                if (p[k].containerElem) window.docManager.loadImages(p[k].containerElem);
                                if (p[k].display) p[k].display(true, false);
                            } catch(e) {}
                        }
                    }
                }
            } catch(err) {}
        `;
        document.body.appendChild(injectImgs);

        const imgs = Array.from(document.querySelectorAll('.outer_page img, .page img, img.absimg'));
        imgs.forEach(img => {
            const orig = img.getAttribute('orig');
            if (orig && (!img.src || img.src === '')) {
                img.src = orig;
            }
            img.style.display = 'block';
            img.style.opacity = '1.0';
            img.style.visibility = 'visible';
        });

        let imagesLoaded = false;
        let imgRetries = 0;
        let displayImgs = 0;
        const totalImgs = imgs.length || 1;

        while ((!imagesLoaded || displayImgs < imgs.length) && imgRetries < 150) {
            let completeCount = imgs.filter(i => i.complete && i.naturalHeight > 0).length;

            if (completeCount >= imgs.length || imgs.length === 0) {
                imagesLoaded = true;
                if (displayImgs < imgs.length) {
                    displayImgs += Math.max(1, Math.ceil((imgs.length - displayImgs) / 4));
                }
            } else {
                if (displayImgs < completeCount) {
                    displayImgs += Math.max(1, Math.ceil((completeCount - displayImgs) / 4));
                } else if (displayImgs < imgs.length) {
                    if (Math.random() > 0.4) displayImgs++;
                }
            }

            displayImgs = Math.min(displayImgs, imgs.length);
            ui.update(`Processing Image ${displayImgs} of ${totalImgs}`);
            await sleep(40);

            if (imagesLoaded && displayImgs === imgs.length) break;
            if (!imagesLoaded) imgRetries++;
        }

        ui.update(`Processing Image ${imgs.length} of ${totalImgs}`);

        ui.update('Opening Print Dialog...');
        await sleep(300);

        let origW = 902;
        let origH = 1272;
        const samplePage = document.querySelector('.outer_page .newpage') || document.querySelector('.newpage');
        if (samplePage) {
            origW = parseInt(samplePage.style.width, 10) || 902;
            origH = parseInt(samplePage.style.height, 10) || 1272;
        }

        const ps = document.createElement('style');
        ps.textContent = `
            @page {
                size: ${origW}px ${origH}px !important;
                margin: 0 !important;
            }
            @media print {
                .outer_page, .page {
                    width: ${origW}px !important;
                    height: ${origH}px !important;
                    max-width: ${origW}px !important;
                    max-height: ${origH}px !important;
                }
                .outer_page .newpage {
                    position: absolute !important;
                    top: 0 !important;
                    left: 0 !important;
                    width: ${origW}px !important;
                    height: ${origH}px !important;
                    transform: none !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }
            }
        `;
        document.head.appendChild(ps);

        const selectors = [
            '.toolbar_drop', '.mobile_overlay', '.promo_banner', '.auto_scribd_download_banner',
            '.inter_pages_container', '.missing_page_buy_link', '#global_header',
            '.page_missing_explanation', '.toolbar_top', '.toolbar_bottom', '.promo_div',
            '.ReactModalPortal', '.between_page_module', '.auto_doc_domain_name',
            '.global_wrapper_header', '.ad-container', '.wrapper_ad', '.ad_unit',
            '.b_tl', '.b_tr', '.b_br', '.b_bl', '.b_t', '.b_r', '.b_b', '.b_l'
        ];
        selectors.forEach(sel => document.querySelectorAll(sel).forEach(el => el.remove()));

        document.querySelectorAll('.document_scroller').forEach(el => {
            el.classList.remove('document_scroller');
            el.style.overflow = 'visible';
            el.style.height = 'auto';
            el.style.maxHeight = 'none';
            el.style.position = 'static';
        });
        document.querySelectorAll('.document_container, .outer_page_container, .auto__embeds_new_show').forEach(el => {
            el.style.height = 'auto';
            el.style.overflow = 'visible';
            el.style.position = 'static';
        });
        document.body.style.overflow = 'visible';
        document.body.style.height = 'auto';
        document.documentElement.style.overflow = 'visible';

        window.scrollTo(0, 0);

        setTimeout(() => {
            window.print();
            const params = new URLSearchParams(window.location.search);
            const returnUrlStr = params.get('return_url');
            if (returnUrlStr) {
                try {
                    let rUrl = new URL(returnUrlStr);
                    rUrl.searchParams.set('sd_success', '1');
                    window.location.href = rUrl.toString();
                } catch(e) {
                    window.location.href = returnUrlStr;
                }
            }
        }, 500);
    }

    if (window.location.search.includes('sd_success=1')) {
        let cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('sd_success');
        window.history.replaceState({}, document.title, cleanUrl.toString());

        const ui = createPopup();
        ui.success();
        setTimeout(() => ui.close(), 3500);
        initMain();
    } else if (window.location.href.includes('sd_auto_download=1')) {
        processEmbed();
    } else {
        initMain();
    }

})();