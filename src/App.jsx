import About from './components/About'
import Contact from './components/Contact'
import Faq from './components/Faq'
import Feedback from './components/Feedback'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Services from './components/Services'
import Start from './components/Start'
import Tips from './components/Tips'

function App() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <section id="inicio"> <Start /> </section>
            <section id="sobre"> <About /> </section>
            <section id="servicos"> <Services /> </section>
            <section id="bem-estar"> <Tips /> </section>
            <section id="depoimentos"> <Feedback /> </section>
            <section id="duvidas"> <Faq /> </section>
            <section id="contato"> <Contact /> </section>
            <Footer />
        </div>
    )
}

export default App
