"use strict";
window.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません。");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
      selectTable();
    }
  },
  false
);
// function play(type) {
//   if (type === "question") {
//     var sound = document.getElementById("swalquestion");
//   } else if (sound === "success") {
//     var sound = document.getElementById("swaloksound");
//   } else if (sound === "error") {
//     var sound = document.getElementById("swalerrorsound");
//   }
//   if (sound) {
//     sound.pause();
//     sound.currentTime = 0;
//     sound.play().catch(() => {});
//   }
// }
function okplay() {
  const oksound = document.getElementById("swaloksound");
  if (oksound) {
    oksound.currentTime = 0;
    oksound.play().catch(() => {});
  }
}
function errorplay() {
  const errorsound = document.getElementById("swalerrorsound");
  if (errorsound) {
    errorsound.currentTime = 0;
    errorsound.play().catch(() => {});
  }
}
function questionplay() {
  const questionsound = document.getElementById("swalquestion");
  if (questionsound) {
    questionsound.currentTime = 0;
    questionsound.play().catch(() => {});
  }
}
function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;
      if (key == "" || value == "") {
        errorplay();
        Swal.fire({
          title: "Memo app",
          html: "Key, Memoはいずれも必須です。",
          type: "error",
          allowOutsideClick: false,
        });
        return;
      } else {
        let w_msg =
          "LocalStorageに\n「" + key + " " + value + "」\nを保存しますか？";
        questionplay();
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();
            let w_msg =
              "LocalStorage に" + key + " " + value + "を保存しました。";
            okplay();
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}
function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      // selectRadioBtn();
      selectCheckBox("select");
    },
    false
  );
}
function selectCheckBox(mode) {
  //let w_sel = "0";
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let W_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        W_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }
  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = W_textMemo;
  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      let w_msg = "1つ選択してください。";
      errorplay();
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      let w_msg = "1つ以上選択してください。";
      errorplay();
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
}
function viewStorage() {
  const list = document.getElementById("list");
  while (list.rows[0]) list.deleteRow(0);
  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);
    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    td1.innerHTML = "<input name = 'chkbox1' type = 'checkbox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = "<img src = '../img/trash.png' class = 'trash'>";
  }

  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });
  $("#table1").trigger("update");
}

function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let w_msg =
          "LocalStorageから選択されている" +
          w_cnt +
          "件を削除 (delete) しますか?";
        questionplay();
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
          allowOutsideClick: false,
        }).then(function (result) {
          if (result.value === true) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();
            let w_msg =
              "LocalStorageから" + w_cnt + "件を削除 (delete) しましました。";
            okplay();
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}
const table1 = document.getElementById("table1");
table1.addEventListener("click", function (e) {
  if (e.target.classList.contains("trash") === true) {
    let tr = e.target.parentNode.parentNode;
    let key = tr.cells[1].firstChild.data;
    let value = tr.cells[2].firstChild.data;

    let w_msg = "LocalStorageから[" + key + " " + value + "]\nを削除しますか?";
    questionplay();
    Swal.fire({
      title: "Memo app",
      html: w_msg,
      type: "question",
      showCancelButton: true,
      allowOutsideClick: false,
    }).then(function (result) {
      if (result.value === true) {
        localStorage.removeItem(key);
        viewStorage();
        let w_msg =
          "LocalStorageから[" + key + " " + value + "]\nを削除しました。";
        okplay();
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "success",
          allowOutsideClick: false,
        });
        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";
      }
    });
  }
});

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      let w_msg = "LocalStorageから全てを削除しますか？";
      questionplay();
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          localStorage.clear();
          viewStorage();
          let w_msg = "LocalStorageのデータを全て削除しました。";
          okplay();
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });
          //window.alert(w_msg);
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}
