// jsonファイルからデータを取得し、tbodyタグ（id="productTable"）の子要素としてデータを追加していきましょう。


document.addEventListener('DOMContentLoaded', function() {
    // fetchでJSONファイルを読み込み
    fetch('data/product.json')
    // responseでJSONデータをJavaScriptに変換
    .then(response => response.json())

    // tbodyデータを取得getElementByIdというid属性で要素を取得するメソッドを使用
    // dataという箱の中身にproduct.jsonの内容を入れる
    .then(data => {const table = document.getElementById('productTable');


        // JSONの配列(データのリスト)dataの要素を1つずつ取り出して繰り返し処理
        // forEachは繰り返し処理
        data.forEach(product => {
            // createElementでHTMLにtr(表)を作成していく
            const tr = document.createElement('tr');

            // trの中身にtdを入れる
            tr.innerHTML = `
            <td>${product.id}</td>
          <td>${product.name}</td>
          <td>${product.price}</td>
          <td>${product.description}</td>`;

          // tbodyの最後に上記で作成したtrを追加
          // appendChild は、HTML要素の中に、別の要素を子として追加するメソッド
          // 親がtable(表全体)で子がtr
        table.appendChild(tr);
        });
    })
    // catchはエラーが起きた時に実行される処理を記載するところ
.catch(error => console.error('エラー:', error));
});