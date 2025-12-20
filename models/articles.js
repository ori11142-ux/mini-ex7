let idCounter = 0
const articles = []

const getAllArticles = () => articles

const getArticle = (id) => articles.find(a => a.id === id)

const createArticle = (title, content) => {
  const newArticle = { id: ++idCounter, title, content}
  articles.push(newArticle)
  return newArticle;
}

const updateArticle = (id, fields) =>{
  const article = articles.find(a => a.id == id)
  if (!article)
     return null
  Object.assign(article, fields) // update only provided fields
  return article
}

const deleteArticle = (id) => {
  const index = articles.findIndex(a => a.id == id)
  if (index === -1) return false
  articles.splice(index, 1)
  return true
}


module.exports = {
  getAllArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle
}