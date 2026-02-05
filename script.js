const articles=document.querySelectorAll('.article');

articles.forEach((article)=>{
    const btn=article.querySelector('.btn');
    const text=article.querySelector('.texts')

    btn.addEventListener('click',()=>{
        article.querySelector('.plus').classList.toggle('hidden')
        article.querySelector('.minus').classList.toggle('hidden')
        text.classList.toggle('hidden')
    })
})