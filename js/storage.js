(function () {
  var KEYS = {
    PETS: 'ps_tma_pets_v1',
    TICKETS: 'ps_tma_tickets_v1',
    REF_COUNT: 'ps_tma_refs_v1'
  };

  function getCloudStorage() {
    if (
      window.Telegram &&
      window.Telegram.WebApp &&
      window.Telegram.WebApp.CloudStorage &&
      typeof window.Telegram.WebApp.isVersionAtLeast === 'function' &&
      window.Telegram.WebApp.isVersionAtLeast('6.9')
    ) {
      return window.Telegram.WebApp.CloudStorage;
    }
    return null;
  }

  function readKey(key, fallbackValue) {
    return new Promise(function (resolve) {
      var cloud = getCloudStorage();
      if (cloud) {
        cloud.getItem(key, function (err, value) {
          if (!err && value) {
            try {
              resolve(JSON.parse(value));
              return;
            } catch (e) {}
          }
          resolve(readLocal(key, fallbackValue));
        });
      } else {
        resolve(readLocal(key, fallbackValue));
      }
    });
  }

  function writeKey(key, data) {
    var serialized = JSON.stringify(data);
    try {
      localStorage.setItem(key, serialized);
    } catch (e) {}

    return new Promise(function (resolve) {
      var cloud = getCloudStorage();
      if (cloud) {
        cloud.setItem(key, serialized, function () {
          resolve(true);
        });
      } else {
        resolve(true);
      }
    });
  }

  function readLocal(key, fallbackValue) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallbackValue;
    } catch (e) {
      return fallbackValue;
    }
  }

  window.PennyStorage = {
    getPets: function () {
      return readKey(KEYS.PETS, []);
    },
    savePets: function (pets) {
      return writeKey(KEYS.PETS, pets);
    },
    getTickets: function (defaultTickets) {
      return readKey(KEYS.TICKETS, defaultTickets || []);
    },
    saveTickets: function (tickets) {
      return writeKey(KEYS.TICKETS, tickets);
    },
    getReferralCount: function () {
      return readKey(KEYS.REF_COUNT, 1);
    },
    saveReferralCount: function (count) {
      return writeKey(KEYS.REF_COUNT, count);
    }
  };
})();
