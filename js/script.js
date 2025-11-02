// Login functionality
document.addEventListener("DOMContentLoaded", function () {
  // Login form validation
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      const user = dataPengguna.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        alert("Login berhasil! Selamat datang, " + user.nama);
        window.location.href = "dashboard.html";
      } else {
        alert("Email/password yang Anda masukkan salah");
      }
    });
  }

  // Modal functionality for login page
  const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");
  const registerBtn = document.getElementById("registerBtn");
  const forgotModal = document.getElementById("forgotPasswordModal");
  const registerModal = document.getElementById("registerModal");
  const closeBtns = document.getElementsByClassName("close");

  if (forgotPasswordBtn) {
    forgotPasswordBtn.onclick = function () {
      forgotModal.style.display = "block";
    };
  }

  if (registerBtn) {
    registerBtn.onclick = function () {
      registerModal.style.display = "block";
    };
  }

  for (let i = 0; i < closeBtns.length; i++) {
    closeBtns[i].onclick = function () {
      forgotModal.style.display = "none";
      registerModal.style.display = "none";
    };
  }

  window.onclick = function (event) {
    if (event.target == forgotModal) {
      forgotModal.style.display = "none";
    }
    if (event.target == registerModal) {
      registerModal.style.display = "none";
    }
  };

  // Forgot password functionality
  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.onclick = function () {
      const email = document.getElementById("forgotEmail").value;
      if (email) {
        alert("Link reset password telah dikirim ke " + email);
        forgotModal.style.display = "none";
      } else {
        alert("Masukkan email yang valid");
      }
    };
  }

  // Register functionality
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nama = document.getElementById("regNama").value;
      const email = document.getElementById("regEmail").value;
      const password = document.getElementById("regPassword").value;
      const role = document.getElementById("regRole").value;
      const lokasi = document.getElementById("regLokasi").value;

      // Simple registration (in real app, this would be sent to server)
      alert("Pendaftaran berhasil! Silakan login dengan akun baru Anda.");
      registerModal.style.display = "none";
      registerForm.reset();
    });
  }

  // Dashboard greeting
  const greeting = document.getElementById("greeting");
  if (greeting) {
    const now = new Date();
    const hour = now.getHours();
    let greetingText = "Selamat Datang";
    if (hour < 12) {
      greetingText = "Selamat Pagi";
    } else if (hour < 18) {
      greetingText = "Selamat Siang";
    } else {
      greetingText = "Selamat Sore";
    }
    greeting.textContent = greetingText;
  }

  // Dashboard modals
  const laporanBtn = document.getElementById("laporanBtn");
  const historiBtn = document.getElementById("historiBtn");
  const laporanModal = document.getElementById("laporanModal");
  const historiModal = document.getElementById("historiModal");

  if (laporanBtn) {
    laporanBtn.onclick = function () {
      laporanModal.style.display = "block";
    };
  }

  if (historiBtn) {
    historiBtn.onclick = function () {
      historiModal.style.display = "block";
    };
  }

  // Tracking functionality
  const trackingForm = document.getElementById("trackingForm");
  if (trackingForm) {
    trackingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nomorDO = document.getElementById("nomorDO").value;
      const trackingData = dataTracking[nomorDO];

      if (trackingData) {
        document.getElementById("nama").textContent = trackingData.nama;
        document.getElementById("status").textContent = trackingData.status;
        document.getElementById("ekspedisi").textContent =
          trackingData.ekspedisi;
        document.getElementById("tanggalKirim").textContent =
          trackingData.tanggalKirim;
        document.getElementById("paket").textContent = trackingData.paket;
        document.getElementById("total").textContent = trackingData.total;

        const perjalananList = document.getElementById("perjalanan");
        perjalananList.innerHTML = "";
        trackingData.perjalanan.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = `${item.waktu}: ${item.keterangan}`;
          perjalananList.appendChild(li);
        });

        document.getElementById("trackingResult").style.display = "block";
      } else {
        alert("Nomor DO tidak ditemukan");
        document.getElementById("trackingResult").style.display = "none";
      }
    });
  }

  // Stok functionality
  const stokBody = document.getElementById("stokBody");
  if (stokBody) {
    dataBahanAjar.forEach((item) => {
      const row = document.createElement("tr");
      row.innerHTML = `
                <td>${item.kodeLokasi}</td>
                <td>${item.kodeBarang}</td>
                <td>${item.namaBarang}</td>
                <td>${item.jenisBarang}</td>
                <td>${item.edisi}</td>
                <td>${item.stok}</td>
                <td><img src="${item.cover}" alt="${item.namaBarang}" style="width: 50px;"></td>
            `;
      stokBody.appendChild(row);
    });
  }

  // Add row functionality
  const addRowBtn = document.getElementById("addRowBtn");
  if (addRowBtn) {
    addRowBtn.onclick = function () {
      const row = document.createElement("tr");
      row.innerHTML = `
                <td><input type="text" placeholder="Kode Lokasi"></td>
                <td><input type="text" placeholder="Kode Barang"></td>
                <td><input type="text" placeholder="Nama Barang"></td>
                <td><input type="text" placeholder="Jenis Barang"></td>
                <td><input type="text" placeholder="Edisi"></td>
                <td><input type="number" placeholder="Stok"></td>
                <td><input type="text" placeholder="Cover URL"></td>
            `;
      stokBody.appendChild(row);
    };
  }
});
