const data = {
  "Hà Nội": {
    "mota": "Hà Nội là thủ đô của Việt Nam, trung tâm chính trị, văn hóa và kinh tế lớn nhất cả nước.",
    "Phúc Thọ": {
      "Xuân Phú": "Phụng Thượng, Phúc Thọ, Hà Nội"
    },
    "Thanh Oai": {
      "Tam Hưng": "Tam Hưng, Thanh Oai, Hà Nội"
    }
  },
  "Hải Phòng": {
    "mota": "Hải Phòng là thành phố cảng lớn nhất miền Bắc, được mệnh danh là thành phố Hoa Phượng Đỏ.",
    "Thủy Nguyên": {
      "Kênh Giang": "Dương Quan, Thủy Nguyên, Hải Phòng"
    }
  }
};

function loadHuyen() {
  const tinh = document.getElementById("tinh").value;
  const huyenSelect = document.getElementById("huyen");
  huyenSelect.innerHTML = '<option value="">-- Chọn quận/huyện --</option>';

  if (tinh && data[tinh]) {
    for (let huyen in data[tinh]) {
      if (huyen === "mota") continue; // Bỏ qua key mô tả
      huyenSelect.innerHTML += `<option value="${huyen}">${huyen}</option>`;
    }
  }

  document.getElementById("xa").innerHTML = '<option value="">-- Chọn phường/xã --</option>';
}

function loadXa() {
  const tinh = document.getElementById("tinh").value;
  const huyen = document.getElementById("huyen").value;
  const xaSelect = document.getElementById("xa");
  xaSelect.innerHTML = '<option value="">-- Chọn phường/xã --</option>';

  if (tinh && huyen && data[tinh][huyen]) {
    for (let xa in data[tinh][huyen]) {
      xaSelect.innerHTML += `<option value="${xa}">${xa}</option>`;
    }
  }
}

function chuyenDoi() {
  const tinh = document.getElementById("tinh").value;
  const huyen = document.getElementById("huyen").value;
  const xa = document.getElementById("xa").value;
  const ketqua = document.getElementById("ketqua");
  const moTaDiv = document.getElementById("moTaTinh");

  if (tinh && huyen && xa) {
    const diaChiMoi = data[tinh]?.[huyen]?.[xa];
    if (diaChiMoi) {
      ketqua.innerHTML = `<strong>Địa danh mới:</strong> ${diaChiMoi}`;
      ketqua.style.display = "block";

      // Hiển thị mô tả tỉnh nếu có
      const moTa = data[tinh]?.mota;
      if (moTa) {
        moTaDiv.innerText = moTa;
        moTaDiv.style.display = "block";
      } else {
        moTaDiv.style.display = "none";
      }

      // Lấy tên tỉnh từ địa chỉ mới và đổi ảnh nền
      const tinhMoi = diaChiMoi.split(",").pop().trim();
      setBackgroundByTinh(tinhMoi);
    } else {
      ketqua.innerHTML = `Không tìm thấy thông tin chuyển đổi cho địa danh đã chọn.`;
      ketqua.style.display = "block";
      moTaDiv.style.display = "none";
    }
  } else {
    alert("Vui lòng chọn đầy đủ Tỉnh/Thành phố, Quận/Huyện, Phường/Xã.");
  }
}

function setBackgroundByTinh(tinhMoi) {
  const images = {
    "Hà Nội": "images/hanoi.jpg",
    "Hải Phòng": "images/haiphong.jpg"
    // Thêm tỉnh khác nếu có ảnh
  };

  const bg = images[tinhMoi];
  if (!bg) return;

  const bgDiv = document.getElementById("background-blur");
  if (bgDiv) {
    bgDiv.style.backgroundImage = `url('${bg}')`;
  }
}

window.onload = function () {
  const tinhSelect = document.getElementById("tinh");
  for (let tinh in data) {
    tinhSelect.innerHTML += `<option value="${tinh}">${tinh}</option>`;
  }
};
