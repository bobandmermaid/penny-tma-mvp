(function () {
  var host = document.getElementById('sprite-host');
  if (host && window.PENNY_SVG_SPRITE) {
    host.innerHTML = window.PENNY_SVG_SPRITE;
  }

  var createApp = Vue.createApp;
  var mockData = window.PENNY_MOCK_DATA;
  var storage = window.PennyStorage;

  function getTgWebApp() {
    if (window.Telegram && window.Telegram.WebApp) {
      return window.Telegram.WebApp;
    }
    return null;
  }

  function haptic(type) {
    var tg = getTgWebApp();
    if (!tg || !tg.HapticFeedback) return;
    if (type === 'success' || type === 'error' || type === 'warning') {
      tg.HapticFeedback.notificationOccurred(type);
    } else {
      tg.HapticFeedback.impactOccurred('light');
    }
  }

  function compressAvatar(file) {
    return new Promise(function (resolve) {
      var reader = new FileReader();
      reader.onload = function (e) {
        var img = new Image();
        img.onload = function () {
          var size = 96;
          var canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          var ctx = canvas.getContext('2d');

          var minSide = Math.min(img.width, img.height);
          var sx = (img.width - minSide) / 2;
          var sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.onerror = function () { resolve(''); };
        img.src = e.target.result;
      };
      reader.onerror = function () { resolve(''); };
      reader.readAsDataURL(file);
    });
  }

  createApp({
    data: function () {
      return {
        mock: mockData,
        activeTab: 'constructor',
        toastMessage: '',
        toastTimer: null,
        validationError: false,

        tgUser: {
          id: 1049281,
          first_name: 'Анна',
          username: 'penny_friend'
        },

        form: {
          type: 1,
          roundFrontSize: 's',
          roundFrontColor: 'gold',
          roundFrontColorName: 'золотой',
          roundFrontFactured: false,

          roundBackSize: 'm',
          roundBackSizeName: 'M (32.6 мм)',
          roundBackColor: 'gold',
          roundBackColorName: 'золотой',
          roundBackFactured: false,

          ring: 'round',
          ringName: 'колечко',

          decor: 'paw',
          decorName: 'лапка',
          decorColor: 'gold',
          decorColorName: 'золотой',

          brush: '',
          brushName: 'нет',
          ball: 'rgb(22, 160, 133)',
          ballName: 'изумрудный',

          addCord: false,
          cord: 'rgb(41, 46, 50)',
          cordName: 'черный',
          neck: 0,

          name: 'Василий',
          nameType: '2',
          prephone: '+7',
          phone: '999•637•63•76',
          prephone2: '+7',
          phone2: '',
          text: ''
        },

        pets: [],
        tickets: [],
        referralCount: 1,
        isSubscribed: false,
        siteOrderInput: '',

        showCheckout: false,
        orderSuccess: null,
        checkout: {
          name: '',
          phone: '',
          telegram: '',
          pet_name: ''
        }
      };
    },

    computed: {
      currentDecorObj: function () {
        if (!this.form.decor) return null;
        var id = this.form.decor;
        return this.mock.decors.find(function (d) { return d.id === id; }) || null;
      },

      maxNameLength: function () {
        var t = this.form.type;
        var sz = this.form.roundBackSize;
        var nt = this.form.nameType;
        if (t === 1) {
          if (sz === 'm') return nt === '1' ? 7 : 19;
          if (sz === 's') return nt === '1' ? 6 : 14;
          return nt === '1' ? 5 : 8;
        }
        return sz === 'm' ? (nt === '1' ? 6 : 14) : (nt === '1' ? 5 : 8);
      },

      maxTextLength: function () {
        return this.form.roundBackSize === 'm' ? 19 : 14;
      },

      frontRoundSize: function () {
        return 80;
      },

      frontArcText: function () {
        if (this.form.type === 1) {
          return this.form.nameType === '2' ? this.form.name : '';
        }
        var p1 = this.form.phone ? (this.form.prephone + '•' + this.form.phone) : '';
        if (this.form.phone !== '' && this.form.phone2 !== '') {
          return this.form.text !== '' ? this.form.text : p1;
        }
        if (this.form.phone2 === '' && this.form.text !== '') {
          return this.form.text;
        }
        return p1;
      },

      frontArcDeg: function () {
        return -87 + (this.frontArcText.length * 8);
      },

      front2ArcDeg: function () {
        return -22 + (this.form.name.length * 9);
      },

      showTwoPhonesInCenter: function () {
        if (this.form.phone === '' || this.form.phone2 === '') return false;
        if (this.form.type === 1 && this.form.roundBackSize === 'xs') return false;
        return true;
      },

      backCenterPhone1: function () {
        return this.form.prephone + '•' + this.formatPhoneCenter(this.form.phone);
      },

      backCenterPhone2: function () {
        return this.form.prephone2 + '•' + this.formatPhoneCenter(this.form.phone2);
      },

      backArcText: function () {
        if (this.showTwoPhonesInCenter) return '';
        var p1 = this.form.phone ? (this.form.prephone + '•' + this.form.phone) : '';
        var p2 = this.form.phone2 ? (this.form.prephone2 + '•' + this.form.phone2) : '';

        if (this.form.type === 1) {
          return p1;
        }
        if (this.form.phone !== '' && this.form.phone2 !== '' && this.form.text === '') {
          return p2;
        }
        if (this.form.phone2 === '' && this.form.text !== '') {
          return p1;
        }
        return this.form.text;
      },

      backArcDeg: function () {
        return -87 + (this.backArcText.length * 8);
      },

      tagTotalPrice: function () {
        var sum = this.mock.pricing.basePrice;
        if (this.form.addCord) {
          sum += this.mock.pricing.cordPrice;
        }
        if (this.currentDecorObj && this.currentDecorObj.price > 0) {
          sum += this.currentDecorObj.price;
        }
        return sum;
      },

      hasEligibleOrder: function () {
        return this.tickets.some(function (t) {
          return t.orderId && t.orderId !== 'REF';
        });
      },

      raffleStepsCount: function () {
        return (this.isSubscribed ? 1 : 0) + (this.hasEligibleOrder ? 1 : 0);
      },

      raffleStepsPercent: function () {
        return this.raffleStepsCount * 50;
      },

      referralLink: function () {
        var uid = this.tgUser && this.tgUser.id ? this.tgUser.id : 'demo101';
        return 'https://t.me/' + this.mock.raffle.botUsername + '?start=ref_' + uid;
      }
    },

    watch: {
      activeTab: function () {
        haptic('light');
        this.syncTelegramMainButton();
      },
      tagTotalPrice: function () {
        this.syncTelegramMainButton();
      },
      showCheckout: function () {
        this.syncTelegramMainButton();
      },
      'form.nameType': function () {
        this.enforceLimits();
      }
    },

    mounted: function () {
      this.initTelegramSdk();
      this.loadPersistedState();
    },

    methods: {
      initTelegramSdk: function () {
        var tg = getTgWebApp();
        if (!tg) return;
        tg.ready();
        tg.expand();
        if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor('#ffffff');
        if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor('#ffffff');

        if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
          var u = tg.initDataUnsafe.user;
          this.tgUser = {
            id: u.id || 1049281,
            first_name: u.first_name || 'Покупатель',
            username: u.username || ''
          };
        }

        var self = this;
        if (tg.MainButton) {
          tg.MainButton.onClick(function () {
            if (!self.showCheckout && self.activeTab === 'constructor') {
              self.openCheckout();
            }
          });
        }
        this.syncTelegramMainButton();
      },

      syncTelegramMainButton: function () {
        var tg = getTgWebApp();
        if (!tg || !tg.MainButton) return;
        if (this.activeTab === 'constructor' && !this.showCheckout) {
          tg.MainButton.setParams({
            text: 'ОФОРМИТЬ ЗАКАЗ · ' + this.tagTotalPrice + ' ₽',
            color: '#181818',
            text_color: '#ffffff',
            is_visible: true
          });
        } else {
          tg.MainButton.hide();
        }
      },

      getDefaultDemoPet: function () {
        return {
          id: 'demo-pet-1',
          name: 'Шелдон',
          nameType: '2',
          prephone: '+7',
          phone: '916•555•34•12',
          prephone2: '+7',
          phone2: '',
          text: '',
          type: 1,
          roundBackSize: 'm',
          roundBackSizeName: 'M (32.6 мм)',
          roundBackColor: 'gold',
          roundBackColorName: 'золотой',
          roundBackFactured: false,
          roundFrontSize: 's',
          roundFrontColor: 'gold',
          roundFrontColorName: 'золотой',
          roundFrontFactured: false,
          ring: 'round',
          ringName: 'колечко',
          decor: 'paw',
          decorName: 'лапка',
          decorColor: 'gold',
          decorColorName: 'золотой',
          addCord: true,
          cord: 'rgb(17, 107, 85)',
          cordName: 'изумрудный',
          neck: 34,
          brush: '',
          brushName: 'нет',
          ball: '',
          ballName: 'нет',
          avatar: ''
        };
      },

      loadPersistedState: function () {
        var self = this;
        storage.getPets().then(function (savedPets) {
          var validPets = Array.isArray(savedPets)
            ? savedPets.filter(function (p) { return p && p.roundBackSize; })
            : [];
          if (validPets.length > 0) {
            self.pets = validPets;
          } else {
            self.pets = [self.getDefaultDemoPet()];
            storage.savePets(self.pets);
          }
        });

        storage.getTickets(this.mock.raffle.initialTickets).then(function (savedTickets) {
          self.tickets = savedTickets;
        });

        storage.getReferralCount().then(function (cnt) {
          self.referralCount = cnt || 1;
        });
      },

      showToast: function (msg) {
        var self = this;
        this.toastMessage = msg;
        if (this.toastTimer) clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(function () {
          self.toastMessage = '';
        }, 2600);
      },

      formatPhoneDots: function (raw) {
        var digits = (raw || '').replace(/\D+/g, '');
        var res = '';
        for (var i = 0; i < digits.length && i < 10; i++) {
          if (i === 3 || i === 6 || i === 8) res += '•';
          res += digits[i];
        }
        return res;
      },

      formatPhoneCenter: function (raw) {
        var digits = (raw || '').replace(/\D+/g, '');
        var res = '';
        for (var i = 0; i < digits.length && i < 11; i++) {
          if (i === 3 || i === 8) res += '•';
          if (i === 6) res += ' •';
          res += digits[i];
        }
        return res;
      },

      formatPhoneField: function (field) {
        this.validationError = false;
        this.form[field] = this.formatPhoneDots(this.form[field]);
      },

      enforceLimits: function () {
        if (this.form.name.length > this.maxNameLength) {
          this.form.name = this.form.name.substring(0, this.maxNameLength);
        }
        if (this.form.text.length > this.maxTextLength) {
          this.form.text = this.form.text.substring(0, this.maxTextLength);
        }
      },

      onPetInput: function () {
        this.validationError = false;
        this.enforceLimits();
      },

      setType: function (type) {
        haptic('light');
        this.form.type = type;
        if (type === 2) {
          this.form.roundBackSize = 'm';
          this.form.roundFrontSize = 's';
          this.form.roundBackSizeName = 'M (32.6 мм) - S (25 мм)';
        } else {
          this.form.roundBackSize = 'm';
          this.form.roundBackSizeName = 'M (32.6 мм)';
        }
        this.enforceLimits();
      },

      changeBackSize: function (size, sizeName) {
        haptic('light');
        this.form.roundBackSize = size;
        this.form.roundBackSizeName = sizeName;
        this.enforceLimits();
      },

      changeFrontSize: function (size, size2, sizeName) {
        haptic('light');
        this.form.roundBackSize = size;
        this.form.roundFrontSize = size2;
        this.form.roundBackSizeName = sizeName;
        this.enforceLimits();
      },

      changeBackColor: function (color, colorName) {
        haptic('light');
        this.form.roundBackColor = color;
        this.form.roundBackColorName = colorName;
      },

      changeFrontColor: function (color, colorName) {
        haptic('light');
        this.form.roundFrontColor = color;
        this.form.roundFrontColorName = colorName;
      },

      setRing: function (ring, ringName) {
        haptic('light');
        this.form.ring = ring;
        this.form.ringName = ringName;
      },

      setCord: function (cordColor, cordName) {
        haptic('light');
        this.form.cord = cordColor;
        this.form.cordName = cordName;
      },

      setDecor: function (decor, decorName) {
        haptic('light');
        if (decor === 'heart_2' || decor === 'heart_3') {
          this.form.decorColor = 'silver';
          this.form.decorColorName = 'серебро';
        }
        this.form.decor = decor;
        this.form.decorName = decorName;
      },

      changeDecorColor: function (color, colorName) {
        haptic('light');
        this.form.decorColor = color;
        this.form.decorColorName = colorName;
      },

      setBrush: function (brushColor, brushName) {
        haptic('light');
        this.form.brush = brushColor;
        this.form.brushName = brushName;
        if (brushColor !== '') {
          this.form.ball = '';
          this.form.ballName = 'нет';
        }
      },

      setBall: function (ballColor, ballName) {
        haptic('light');
        this.form.ball = ballColor;
        this.form.ballName = ballName;
        if (ballColor !== '') {
          this.form.brush = '';
          this.form.brushName = 'нет';
        }
      },

      toggleUpsell: function (id) {
        haptic('light');
        var idx = this.selectedUpsells.indexOf(id);
        if (idx === -1) this.selectedUpsells.push(id);
        else this.selectedUpsells.splice(idx, 1);
      },

      validateConstructor: function () {
        var nameOk = (this.form.name || '').trim().length >= 1;
        var phoneDigits = (this.form.phone || '').replace(/\D+/g, '');
        return nameOk && phoneDigits.length >= 7;
      },

      buildOrderComment: function () {
        var lines = [];
        if (this.form.name !== '') {
          lines.push('кличка: ' + this.form.name + (this.form.nameType === '1' ? ' (в строчку)' : ' (по кругу)'));
        }
        if (this.form.type === 2 && this.form.text !== '') {
          lines.push('надпись: ' + this.form.text);
        }
        var phoneLine = 'телефон: ' + this.form.prephone + '•' + this.form.phone;
        if (((this.form.type === 1 && this.form.roundBackSize !== 'xs') || this.form.type === 2) && this.form.phone2 !== '') {
          phoneLine += '; телефон №2: ' + this.form.prephone2 + '•' + this.form.phone2;
        }
        lines.push(phoneLine + ';');

        if (this.form.type === 1) {
          lines.push('одинарный - ' + this.form.roundBackSize + ' ' + this.form.roundBackColorName + (this.form.roundBackFactured ? ' фактурный' : '') + ';');
        } else {
          lines.push(
            'двойной - ' +
            this.form.roundFrontSize + ' ' + this.form.roundFrontColorName + (this.form.roundFrontFactured ? ' фактурный' : '') + ', ' +
            this.form.roundBackSize + ' ' + this.form.roundBackColorName + (this.form.roundBackFactured ? ' фактурный' : '') + ';'
          );
        }

        if (this.form.addCord) {
          lines.push('шнурок ' + this.form.cordName + ' (' + (this.form.neck || 0) + 'см);');
        } else {
          lines.push('форма кольца: ' + this.form.ringName + ';');
        }

        if (this.form.decorName !== 'нет') {
          var decorPart = 'украшение: ' + this.form.decorName;
          if (this.currentDecorObj && this.currentDecorObj.type === 'metal') {
            decorPart += ' (' + this.form.decorColorName + ')';
          }
          lines.push(decorPart + ';');
        }
        if (this.form.brushName !== 'нет') lines.push('кисточка: цвет ' + this.form.brushName);
        if (this.form.ballName && this.form.ballName !== 'нет') lines.push('помпон: цвет ' + this.form.ballName);
        return lines.join('\n');
      },

      openCheckout: function () {
        if (!this.validateConstructor()) {
          this.validationError = true;
          haptic('error');
          return;
        }
        this.validationError = false;
        haptic('light');
        this.checkout.name = this.tgUser.first_name || '';
        this.checkout.phone = this.form.phone;
        this.checkout.telegram = this.tgUser.username ? ('@' + this.tgUser.username) : '';
        this.checkout.pet_name = this.form.name;
        this.orderSuccess = null;
        this.showCheckout = true;
      },

      closeCheckout: function () {
        this.showCheckout = false;
        this.orderSuccess = null;
      },

      submitOrder: function () {
        var cleanTg = (this.checkout.telegram || '')
          .trim()
          .replace(/^https?:\/\/t\.me\//i, '')
          .replace(/^t\.me\//i, '')
          .replace(/^@+/, '')
          .slice(0, 64);

        var cleanPetName = (this.checkout.pet_name || '').trim().slice(0, 64);
        var orderId = 15200 + Math.floor(Math.random() * 799);

        var orderPayload = {
          name: (this.checkout.name || 'Клиент TMA').trim(),
          phone: '+7 ' + (this.checkout.phone || this.form.phone).trim(),
          telegram: cleanTg,
          pet_name: cleanPetName,
          total_sum: this.tagTotalPrice,
          items: [
            {
              product: 6325,
              external_id: 'PS1901364',
              name: 'Адресник Penny & Sheldon',
              price: this.tagTotalPrice,
              quantity: 1,
              comment: this.buildOrderComment()
            }
          ]
        };

        console.log('[Penny TMA -> /ajax/order payload]', orderPayload);

        var awardedTicket = '';
        if (this.tagTotalPrice >= this.mock.pricing.raffleThreshold) {
          awardedTicket = 'PS-' + (1000 + Math.floor(Math.random() * 8999));
          this.tickets.unshift({
            code: awardedTicket,
            orderId: String(orderId),
            date: 'сегодня',
            source: 'заказ №' + orderId
          });
          storage.saveTickets(this.tickets);
        }

        haptic('success');
        this.orderSuccess = {
          id: orderId,
          telegram: cleanTg ? ('@' + cleanTg) : '',
          pet_name: cleanPetName,
          ticketCode: awardedTicket
        };
      },

      saveCurrentToPassport: function () {
        if (!(this.form.name || '').trim()) {
          this.validationError = true;
          haptic('error');
          return;
        }
        var snapshot = JSON.parse(JSON.stringify(this.form));
        snapshot.id = 'pet-' + Date.now();
        snapshot.avatar = '';
        this.pets.unshift(snapshot);
        storage.savePets(this.pets);
        haptic('success');
        this.showToast('сохранено в паспорт: ' + snapshot.name);
      },

      saveAndGoPassport: function () {
        this.saveCurrentToPassport();
        this.closeCheckout();
        this.activeTab = 'passport';
      },

      deletePet: function (petId) {
        haptic('light');
        this.pets = this.pets.filter(function (p) { return p.id !== petId; });
        storage.savePets(this.pets);
        this.showToast('карточка удалена');
      },

      handlePhotoChange: function (event, petId) {
        var file = event.target.files && event.target.files[0];
        if (!file) return;
        var self = this;
        compressAvatar(file).then(function (dataUrl) {
          if (!dataUrl) return;
          var target = self.pets.find(function (p) { return p.id === petId; });
          if (target) {
            target.avatar = dataUrl;
            storage.savePets(self.pets);
            haptic('success');
            self.showToast('фото питомца обновлено');
          }
        });
      },

      describePetConfig: function (pet) {
        var parts = [
          pet.type === 2 ? 'два медальона' : 'один медальон',
          pet.roundBackColorName + (pet.roundBackFactured ? ' фактурный' : '')
        ];
        if (pet.addCord) parts.push('шнурок: ' + pet.cordName);
        if (pet.brushName && pet.brushName !== 'нет') parts.push('кисточка: ' + pet.brushName);
        else if (pet.ballName && pet.ballName !== 'нет') parts.push('помпон: ' + pet.ballName);
        return parts.join(' · ');
      },

      orderDuplicateInNewColor: function (pet) {
        haptic('success');
        var copy = JSON.parse(JSON.stringify(pet));
        delete copy.id;
        delete copy.avatar;
        copy.brush = '';
        copy.brushName = 'нет';
        copy.ball = '';
        copy.ballName = 'нет';

        this.form = Object.assign({}, this.form, copy);
        this.activeTab = 'constructor';
        this.showToast('макет «' + pet.name + '» загружен — выберите новый цвет');

        this.$nextTick(function () {
          var el = document.getElementById('accessories-palette');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      },

      copyReferralLink: function () {
        var link = this.referralLink;
        var self = this;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(link).then(function () {
            haptic('success');
            self.showToast('реферальная ссылка скопирована');
          });
        }
      },

      shareReferralLink: function () {
        var tg = getTgWebApp();
        var text = 'Привет! Собрал адресник для хвостика в Penny & Sheldon — дарю ссылку на участие в розыгрыше:';
        var shareUrl = 'https://t.me/share/url?url=' + encodeURIComponent(this.referralLink) + '&text=' + encodeURIComponent(text);
        if (tg && typeof tg.openTelegramLink === 'function') tg.openTelegramLink(shareUrl);
        else window.open(shareUrl, '_blank');
      },

      confirmSubscription: function () {
        this.isSubscribed = true;
        haptic('success');
        this.showToast('подписка на @pennysheldon подтверждена');
      },

      claimSiteOrderTicket: function () {
        var num = (this.siteOrderInput || '').replace(/\D+/g, '');
        if (!num) {
          haptic('error');
          this.showToast('введите номер оплаченного заказа с сайта');
          return;
        }
        var exists = this.tickets.some(function (t) { return t.orderId === num; });
        if (exists) {
          haptic('warning');
          this.showToast('по заказу №' + num + ' билет уже выдан');
          return;
        }
        var code = 'PS-' + (1000 + Math.floor(Math.random() * 8999));
        this.tickets.unshift({
          code: code,
          orderId: num,
          date: 'только что',
          source: 'заказ с сайта №' + num
        });
        storage.saveTickets(this.tickets);
        this.siteOrderInput = '';
        haptic('success');
        this.showToast('заказ №' + num + ' подтверждён · билет ' + code);
      },

      openShopSite: function () {
        var tg = getTgWebApp();
        var url = 'https://pennysheldon.com/shop';
        if (tg && typeof tg.openLink === 'function') {
          tg.openLink(url);
        } else {
          window.open(url, '_blank');
        }
      },

      simulateFriendOrder: function () {
        var code = 'PS-' + (1000 + Math.floor(Math.random() * 8999));
        this.referralCount += 1;
        this.tickets.unshift({ code: code, orderId: 'REF', date: 'только что', source: 'заказ друга' });
        storage.saveReferralCount(this.referralCount);
        storage.saveTickets(this.tickets);
        haptic('success');
        this.showToast('+1 билет за друга: ' + code);
      }
    }
  }).mount('#app');
})();
