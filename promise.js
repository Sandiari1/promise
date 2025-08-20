function testASyncrhonus() {
  return new Promise((resolve) => {
    console.log("Pesan Kopi");
    setTimeout(() => {
      console.log("Pesanan sedang dibuat...");
      return resolve("Kopi siap disajikan");
    }, 2000); 
  });
}

const prosesPesanan = async () => {
  const response = await testASyncrhonus();
  console.log(response);
  console.log("Customer menghabiskan kopi");
};

prosesPesanan();


async function ambilUser1(id) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
    const data = await response.json();

    console.log("username:", data.username);
    console.log("email:", data.email);

    return { username: data.username, email: data.email };
  } catch (error) {
    console.error("Terjadi kesalahan:", error);
  }
}

ambilUser1(1); 



async function ambilUser2(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await response.json();

    // Hanya ambil id dan title
    console.log("ID:", data.id);
    console.log("Title:", data.title);

    return { id: data.id, title: data.title };
  } catch (error) {
    console.error("Terjadi kesalahan:", error);
  }
}


ambilUser2(2);

