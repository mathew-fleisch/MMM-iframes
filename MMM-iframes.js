Module.register("MMM-iframes", {
        defaults: {
                updateInterval: 300,
                animationSpeed: 0,
                iframeId: "iframes",
                iframeSrc: "",
                iframeLegend: "",
                currentIframe: 0,
                iframes: []
        },

        getTemplate() { return "MMM-iframes.njk"; },
        getTemplateData() {
                let currentUrl = (this.config.iframes && this.config.iframes.length > 0) 
                        ? this.config.iframes[this.config.currentIframe] 
                        : "";

                let iframeHtml = "";
                if (currentUrl) {
                        if (currentUrl.indexOf("<iframe") !== -1) {
                                iframeHtml = currentUrl;
                        } else {
                                // Removed tuvok-cam class to fix alignment fallback
                                iframeHtml = '<iframe src="' + currentUrl + '" allow="autoplay; fullscreen; picture-in-picture; encrypted-media;" referrerpolicy="strict-origin-when-cross-origin" scrolling="no"></iframe>';
                        }
                } else {
                        iframeHtml = this.config.iframeSrc;
                }

                if (iframeHtml.indexOf("<iframe") !== -1) {
                        if (iframeHtml.indexOf("allow=") === -1) {
                                iframeHtml = iframeHtml.replace("<iframe", '<iframe allow="autoplay; fullscreen; picture-in-picture; encrypted-media;"');
                        }
                        if (iframeHtml.indexOf("referrerpolicy=") === -1) {
                                iframeHtml = iframeHtml.replace("<iframe", '<iframe referrerpolicy="strict-origin-when-cross-origin"');
                        }
                }

                return {
                        iframeId: this.config.iframeId,
                        iframeHtml: iframeHtml,
                        iframeLegend: this.config.iframeLegend,
                        currentIframe: this.config.currentIframe + 1,
                        totalIframes: (this.config.iframes ? this.config.iframes.length : 0)
                };
        },

        start: function () {
                this.updated = Date.now();

                setInterval(() => {
                        const now = Date.now();
                        if ((now - this.updated) >= (this.config.updateInterval * 1000)) {
                                this.config.currentIframe = (this.config.currentIframe + 1) % this.config.iframes.length;
                                this.updated = Date.now();
                                this.updateDom(0);
                        }
                }, 1000);

                window.addEventListener('keyup', (event) => {
                        if (event.keyCode == 49) { this.config.currentIframe = (this.config.currentIframe - 1 + this.config.iframes.length) % this.config.iframes.length; this.updated = Date.now(); this.updateDom(0); }
                        else if (event.keyCode == 50) { this.config.currentIframe = (this.config.currentIframe + 1) % this.config.iframes.length; this.updated = Date.now(); this.updateDom(0); }
                        else if (event.keyCode == 51) { this.config.currentIframe = 0; this.updated = Date.now(); this.updateDom(0); }
                });
        }
});
