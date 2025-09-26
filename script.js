class UniformCanvasDrawer {
    constructor() {
        this.canvas = document.getElementById('uniform-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.colors = {
            vest: '#ffffff',
            pants: '#ffffff',
            socks: '#ffffff'
        };

        this.initializeElements();
        this.initializeEventListeners();
        this.drawUniform();
    }

    initializeElements() {
        // カラーピッカー
        this.vestColorInput = document.getElementById('vest-color');
        this.pantsColorInput = document.getElementById('pants-color');
        this.socksColorInput = document.getElementById('socks-color');

        // HEX表示
        this.vestHexDisplay = document.getElementById('vest-hex');
        this.pantsHexDisplay = document.getElementById('pants-hex');
        this.socksHexDisplay = document.getElementById('socks-hex');

        // ボタン
        this.resetBtn = document.getElementById('reset-btn');
        this.copyImageBtn = document.getElementById('copy-image-btn');
        this.feedbackMessage = document.getElementById('copy-feedback');

        // カラーパレットボタン
        this.colorButtons = document.querySelectorAll('.color-btn');
    }

    initializeEventListeners() {
        // カラーピッカーのイベント
        this.vestColorInput.addEventListener('input', (e) => {
            this.updateColor('vest', e.target.value);
        });

        this.pantsColorInput.addEventListener('input', (e) => {
            this.updateColor('pants', e.target.value);
        });

        this.socksColorInput.addEventListener('input', (e) => {
            this.updateColor('socks', e.target.value);
        });

        // リセットボタン
        this.resetBtn.addEventListener('click', () => {
            this.resetColors();
        });

        // 画像コピーボタン
        this.copyImageBtn.addEventListener('click', () => {
            this.exportToClipboard();
        });

        // カラーパレットボタン
        this.colorButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const color = e.target.dataset.color;
                const paletteId = e.target.closest('.color-palette').id;

                if (paletteId === 'vest-palette') {
                    this.updateColor('vest', color);
                } else if (paletteId === 'pants-palette') {
                    this.updateColor('pants', color);
                } else if (paletteId === 'socks-palette') {
                    this.updateColor('socks', color);
                }

                this.updateActiveColorButton(e.target, paletteId);
            });
        });

        // キャンバスクリックイベント（部位選択）
        this.canvas.addEventListener('click', (e) => {
            this.handleCanvasClick(e);
        });
    }

    updateColor(part, color) {
        this.colors[part] = color;

        // カラーピッカーとHEX表示を更新
        if (part === 'vest') {
            this.vestColorInput.value = color;
            this.vestHexDisplay.textContent = color.toUpperCase();
            this.updateActiveColorButton(null, 'vest-palette', color);
        } else if (part === 'pants') {
            this.pantsColorInput.value = color;
            this.pantsHexDisplay.textContent = color.toUpperCase();
            this.updateActiveColorButton(null, 'pants-palette', color);
        } else if (part === 'socks') {
            this.socksColorInput.value = color;
            this.socksHexDisplay.textContent = color.toUpperCase();
            this.updateActiveColorButton(null, 'socks-palette', color);
        }

        this.drawUniform();
    }

    updateActiveColorButton(clickedButton, paletteId, color = null) {
        const palette = document.getElementById(paletteId);
        const buttons = palette.querySelectorAll('.color-btn');

        buttons.forEach(btn => btn.classList.remove('active'));

        if (clickedButton) {
            clickedButton.classList.add('active');
        } else if (color) {
            const targetButton = palette.querySelector(`[data-color="${color.toLowerCase()}"]`);
            if (targetButton) {
                targetButton.classList.add('active');
            }
        }
    }

    drawUniform() {
        // キャンバスをクリア
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 背景を白に
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 上着を描画
        this.drawVest();

        // ハーフパンツを描画
        this.drawPants();

        // 靴下を描画
        this.drawSocks();

        // 胸番号を描画
        this.drawJerseyNumber();
    }

    drawVest() {
        this.ctx.fillStyle = this.colors.vest;
        this.ctx.strokeStyle = '#333333';
        this.ctx.lineWidth = 2;

        // 上着の本体（台形風）
        this.ctx.beginPath();
        this.ctx.moveTo(150, 80);  // 左肩
        this.ctx.lineTo(250, 80);  // 右肩
        this.ctx.lineTo(260, 200); // 右裾
        this.ctx.lineTo(140, 200); // 左裾
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // 袖（左）
        this.ctx.beginPath();
        this.ctx.moveTo(150, 80);
        this.ctx.lineTo(120, 90);
        this.ctx.lineTo(115, 140);
        this.ctx.lineTo(140, 150);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // 袖（右）
        this.ctx.beginPath();
        this.ctx.moveTo(250, 80);
        this.ctx.lineTo(280, 90);
        this.ctx.lineTo(285, 140);
        this.ctx.lineTo(260, 150);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // 襟
        this.ctx.fillStyle = this.colors.vest;
        this.ctx.beginPath();
        this.ctx.moveTo(180, 80);
        this.ctx.lineTo(220, 80);
        this.ctx.lineTo(215, 60);
        this.ctx.lineTo(185, 60);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }

    drawPants() {
        this.ctx.fillStyle = this.colors.pants;
        this.ctx.strokeStyle = '#333333';
        this.ctx.lineWidth = 2;

        // パンツの本体
        this.ctx.beginPath();
        this.ctx.moveTo(160, 200); // 左上
        this.ctx.lineTo(240, 200); // 右上
        this.ctx.lineTo(245, 280); // 右下
        this.ctx.lineTo(155, 280); // 左下
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // 太ももの肌色部分（左）
        this.ctx.fillStyle = '#F4C2A1'; // 肌色
        this.ctx.beginPath();
        this.ctx.moveTo(160, 280);
        this.ctx.lineTo(190, 280);
        this.ctx.lineTo(195, 320);
        this.ctx.lineTo(155, 320);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // 太ももの肌色部分（右）
        this.ctx.fillStyle = '#F4C2A1'; // 肌色
        this.ctx.beginPath();
        this.ctx.moveTo(210, 280);
        this.ctx.lineTo(240, 280);
        this.ctx.lineTo(245, 320);
        this.ctx.lineTo(205, 320);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }

    drawSocks() {
        this.ctx.fillStyle = this.colors.socks;
        this.ctx.strokeStyle = '#333333';
        this.ctx.lineWidth = 2;

        // 左靴下
        this.ctx.beginPath();
        this.ctx.moveTo(155, 320);
        this.ctx.lineTo(195, 320);
        this.ctx.lineTo(200, 380);
        this.ctx.lineTo(150, 380);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // 右靴下
        this.ctx.beginPath();
        this.ctx.moveTo(205, 320);
        this.ctx.lineTo(245, 320);
        this.ctx.lineTo(250, 380);
        this.ctx.lineTo(200, 380);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }

    drawJerseyNumber() {
        // 番号の背景色に応じて文字色を決定
        const brightness = this.calculateBrightness(this.colors.vest);
        const textColor = brightness > 128 ? '#000000' : '#ffffff';
        const shadowColor = brightness > 128 ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)';

        this.ctx.font = 'bold 36px Arial';
        this.ctx.fillStyle = textColor;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';

        // テキストシャドウの代わりに縁取り
        this.ctx.strokeStyle = shadowColor;
        this.ctx.lineWidth = 3;
        this.ctx.strokeText('10', 200, 140);

        this.ctx.fillText('10', 200, 140);
    }

    calculateBrightness(hexColor) {
        const hex = hexColor.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        return Math.round(0.299 * r + 0.587 * g + 0.114 * b);
    }

    handleCanvasClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // クリック位置に基づいて部位を判定
        if (y >= 60 && y <= 200) {
            // 上着エリア
            this.showPartInfo('上着をクリックしました');
        } else if (y >= 200 && y <= 320) {
            // パンツエリア
            this.showPartInfo('パンツをクリックしました');
        } else if (y >= 320 && y <= 380) {
            // 靴下エリア
            this.showPartInfo('靴下をクリックしました');
        }
    }

    showPartInfo(message) {
        this.showFeedback(message, 'info');
    }

    resetColors() {
        const defaultColor = '#ffffff';
        this.updateColor('vest', defaultColor);
        this.updateColor('pants', defaultColor);
        this.updateColor('socks', defaultColor);
        this.showFeedback('色がリセットされました', 'success');
    }

    async exportToClipboard() {
        try {
            this.canvas.toBlob(async (blob) => {
                try {
                    await navigator.clipboard.write([
                        new ClipboardItem({
                            'image/png': blob
                        })
                    ]);
                    this.showFeedback('画像がクリップボードにコピーされました！', 'success');
                } catch (error) {
                    console.error('クリップボードへのコピーに失敗:', error);
                    this.showFeedback('クリップボードへのコピーに失敗しました', 'error');
                }
            }, 'image/png', 0.95);
        } catch (error) {
            console.error('画像の生成に失敗:', error);
            this.showFeedback('画像の生成に失敗しました', 'error');
        }
    }

    showFeedback(message, type) {
        this.feedbackMessage.textContent = message;
        this.feedbackMessage.className = `feedback-message ${type}`;

        setTimeout(() => {
            this.feedbackMessage.textContent = '';
            this.feedbackMessage.className = 'feedback-message';
        }, 3000);
    }
}

// DOMが読み込まれたら初期化
document.addEventListener('DOMContentLoaded', () => {
    new UniformCanvasDrawer();
});

// ページが完全に読み込まれた後の追加処理
window.addEventListener('load', () => {
    if (!navigator.clipboard) {
        console.warn('このブラウザはClipboard APIをサポートしていません');
        const copyBtn = document.getElementById('copy-image-btn');
        copyBtn.textContent = '📋 画像をコピー（未対応）';
        copyBtn.disabled = true;
        copyBtn.style.opacity = '0.5';
    }
});