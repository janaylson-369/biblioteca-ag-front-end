import { useEffect, useMemo, useState } from "react";
import Banner from "../components/ComponentsHome/BannerMain/Banner";
import NavMain from "../components/ComponentsHome/NavMain/Nav";
import Content from "../components/ComponentsHome/ContentMain/Content";
import { buscarLivros } from "../services/api";
import styles from "./Home.module.css";

const normalizar = (texto) =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Home() {
    const [livros, setLivros] = useState([]);
    const [busca, setBusca] = useState("");
    const [categoria, setCategoria] = useState("Todos");
    const [apenasDisponiveis, setApenasDisponiveis] = useState(false);

    useEffect(() => {
        buscarLivros({ page: 0, size: 12 })
            .then((dados) => setLivros(dados.livros))
            .catch((erro) => console.error("Erro ao carregar livros na Home:", erro));
    }, []);

    const livrosFiltrados = useMemo(() => {
        const termo = normalizar(busca.trim());
        return livros.filter((l) => {
            if (categoria !== "Todos" && l.categoria !== categoria) return false;
            if (apenasDisponiveis && !l.disponivel) return false;
            if (!termo) return true;
            return normalizar(`${l.titulo} ${l.autor} ${l.categoria}`).includes(termo);
        });
    }, [livros, busca, categoria, apenasDisponiveis]);

    function irParaAcervo() {
        document.getElementById("acervo")?.scrollIntoView({ behavior: "smooth" });
    }

    return (
        <>
            <Banner busca={busca} onBuscaChange={setBusca} onBuscar={irParaAcervo} />
            <NavMain
                categoriaAtiva={categoria}
                onCategoria={setCategoria}
                apenasDisponiveis={apenasDisponiveis}
                onApenasDisponiveis={setApenasDisponiveis}
            />
            <Content livros={livrosFiltrados} />
            <section id="horarios" className={styles.horarios}>
                <h2>Horários e localização</h2>
                <p>Endereço, telefone, e-mail e horários de atendimento serão informados após confirmação pela administração da biblioteca.</p>
            </section>
        </>
    );
}