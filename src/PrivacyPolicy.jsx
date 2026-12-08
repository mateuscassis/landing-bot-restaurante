import React from "react";
import { ArrowUpRight, Cookie } from "lucide-react";
import "./privacy.css";

const updatedOn = "8 de dezembro de 2026";

export default function PrivacyPolicy({ onManageCookies }) {
  return (
    <article className="privacy-page">
      <header className="privacy-hero">
        <div className="container">
          <span className="privacy-eyebrow">MCA TECH · Privacidade</span>
          <h1>Política de Privacidade</h1>
          <p>Entenda como tratamos informações pessoais quando você conhece nossas soluções ou solicita uma proposta.</p>
          <span className="privacy-updated">Última atualização: {updatedOn}</span>
        </div>
      </header>

      <div className="container privacy-layout">
        <nav className="privacy-toc" aria-label="Navegação da política de privacidade">
          <strong>Nesta página</strong>
          <a href="#controlador">Responsável e contato</a>
          <a href="#dados">Dados e coleta</a>
          <a href="#finalidades">Finalidades e bases legais</a>
          <a href="#anuncios">Anúncios, Meta e WhatsApp</a>
          <a href="#cookies">Cookies e armazenamento local</a>
          <a href="#compartilhamento">Compartilhamento e transferências</a>
          <a href="#retencao">Retenção e segurança</a>
          <a href="#direitos">Seus direitos</a>
        </nav>

        <div className="privacy-content">
          <p className="privacy-intro">
            Esta política explica o tratamento de dados pessoais pela MCA TECH no site
            institucional e no atendimento de solicitações comerciais. Ela considera a Lei
            nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD). Os dados são
            solicitados apenas na medida necessária para entender a demanda e dar
            continuidade ao contato.
          </p>

          <section id="controlador">
            <h2>1. Responsável pelo tratamento e contato</h2>
            <p>
              O responsável indicado neste site é a MCA TECH, marca que oferece
              desenvolvimento de software, sistemas personalizados, automação empresarial,
              integrações e soluções de inteligência artificial. A razão social e os dados
              cadastrais da pessoa jurídica responsável não estão identificados no código
              disponível e precisam ser confirmados antes da publicação desta política.
            </p>
            <p>
              Para contato público, a MCA TECH informa o Instagram{" "}
              <a href="https://www.instagram.com/mcatechsistemas/" target="_blank" rel="noreferrer">
                @mcatechsistemas <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              . Não foi identificado um endereço de e-mail ou canal dedicado a solicitações
              de privacidade. Recomendamos informar um canal direto e confirmar os dados
              completos do controlador antes de publicar.
            </p>
          </section>

          <section id="dados">
            <h2>2. Dados pessoais e formas de coleta</h2>
            <p>
              No formulário de solicitação de proposta deste site, podem ser tratados:
            </p>
            <ul>
              <li>nome, empresa, cargo ou função, segmento e telefone/WhatsApp;</li>
              <li>e-mail, quando informado;</li>
              <li>solução desejada, descrição do problema, processo atual e sistema existente;</li>
              <li>quantidade estimada de usuários, faixa de investimento e prazo pretendido;</li>
              <li>confirmação de ciência do aviso de privacidade e data/hora do registro.</li>
            </ul>
            <p>
              Se você autorizar a categoria de marketing, também podem ser associados ao
              pedido os parâmetros de campanha presentes no endereço acessado: origem,
              mídia, campanha, conteúdo, termo de busca e identificador <code>fbclid</code>.
              O sistema registra ainda dados operacionais do pedido, como página de origem,
              data de criação, etapa de atendimento e classificação comercial calculada a
              partir das respostas.
            </p>
            <p>
              As informações são coletadas quando você preenche e envia o formulário do
              site. Campanhas no Facebook ou Instagram podem usar formulários instantâneos
              da Meta, que coletam os campos exibidos em cada campanha — por exemplo, nome,
              telefone, empresa, cargo, solução de interesse, prazo para iniciar o projeto
              e informações fornecidas voluntariamente. O recebimento desses formulários
              pela MCA TECH e os campos habilitados devem ser confirmados com a equipe
              responsável pelas campanhas antes da publicação.
            </p>
          </section>

          <section id="finalidades">
            <h2>3. Para que usamos os dados e bases legais</h2>
            <p>Conforme o contexto de cada solicitação, os dados podem ser usados para:</p>
            <ul>
              <li>responder contatos, entender necessidades e prestar atendimento comercial;</li>
              <li>preparar, enviar e acompanhar orçamentos e propostas;</li>
              <li>organizar solicitações no CRM e evitar registros duplicados recentes;</li>
              <li>medir campanhas publicitárias, quando houver consentimento de marketing;</li>
              <li>cumprir obrigações legais ou regulatórias, quando aplicáveis.</li>
            </ul>
            <p>
              A análise e as providências solicitadas pelo próprio titular podem se apoiar
              nos procedimentos preliminares relacionados a contrato, a pedido do titular
              (art. 7º, V, da LGPD). O formulário também exige a confirmação da ciência e
              autorização para uso dos dados no contato comercial, registrando a versão do
              aviso e a data/hora do envio; a adequação dessa manifestação como base legal
              deve ser validada juridicamente pela MCA TECH. O envio de eventos do Pixel da
              Meta e o uso de dados para atribuição de campanhas dependem da autorização
              para marketing (art. 7º, I). Obrigações legais podem fundamentar os
              tratamentos correspondentes (art. 7º, II). O envio de uma solicitação
              comercial não autoriza automaticamente publicidade comportamental.
            </p>
          </section>

          <section id="anuncios">
            <h2>4. Meta Ads, formulários instantâneos e WhatsApp</h2>
            <p>
              O site contém integração com o Pixel da Meta, identificado no código pelo ID
              2393139811462030. Em produção, o Pixel só é carregado depois que a categoria
              Marketing é autorizada; ele não é carregado no ambiente de desenvolvimento
              nem na área administrativa. Com essa autorização, o código pode enviar à
              Meta eventos de visualização de página, visualização de solução, clique de
              contato no Instagram, início do formulário e envio de lead confirmado. Os
              parâmetros de evento implementados não incluem nome, telefone, e-mail ou
              descrição do projeto. A Meta recebe informações técnicas da conexão e do
              navegador ao carregar o Pixel, conforme a própria plataforma.
            </p>
            <p>
              UTMs e o identificador <code>fbclid</code> são mantidos na sessão do
              navegador e enviados junto ao pedido comercial somente quando o consentimento
              de marketing está ativo. Os formulários instantâneos do Facebook e Instagram
              são hospedados pela Meta e têm aviso e controles próprios da plataforma;
              confirme como as respostas são transferidas e acessadas pela MCA TECH.
            </p>
            <p>
              O formulário deste site solicita um telefone/WhatsApp para retorno, mas não
              foi encontrado um botão ou integração de atendimento direto pelo WhatsApp no
              código analisado. Se você iniciar uma conversa pelo WhatsApp por outro canal,
              a MCA TECH poderá tratar os dados e mensagens que você enviar para responder
              ao contato. A plataforma WhatsApp, oferecida pela Meta, também trata dados
              conforme seus próprios termos e avisos. Confirme se esse canal é efetivamente
              utilizado no atendimento comercial e quais dados são nele mantidos.
            </p>
          </section>

          <section id="cookies">
            <h2>5. Cookies e armazenamento no navegador</h2>
            <p>
              No código do site analisado não foi identificada gravação direta de cookies
              próprios. As preferências de privacidade são guardadas no armazenamento local
              do navegador, e os parâmetros de campanha e identificadores de eventos usam
              o armazenamento de sessão. Com consentimento de Marketing, o script externo
              do Pixel da Meta pode usar cookies ou tecnologias semelhantes, de acordo com
              a implementação e as políticas da Meta.
            </p>
            <p>
              O site carrega fontes pelo Google Fonts (Inter e Montserrat; o HTML também
              declara Bebas Neue), conectando o navegador aos serviços de fontes do
              Google. Não foi identificada ferramenta de análise de audiência ativa na
              categoria Analíticos. A preferência dessa categoria pode ser salva, mas não
              há fornecedor analítico configurado no código examinado.
            </p>
            <p>
              Você pode aceitar, recusar ou ajustar as categorias opcionais no aviso de
              privacidade e alterar sua escolha a qualquer momento em “Gerenciar cookies”,
              no rodapé. Revogar o consentimento impede novos carregamentos do Pixel pelo
              site, mas não apaga automaticamente informações que já tenham sido recebidas
              pela Meta nem necessariamente remove dados armazenados pelo próprio
              navegador.
            </p>
            <button type="button" className="privacy-preferences" onClick={onManageCookies}>
              <Cookie size={17} aria-hidden="true" /> Gerenciar preferências de cookies
            </button>
          </section>

          <section id="compartilhamento">
            <h2>6. Compartilhamento e transferências internacionais</h2>
            <p>
              Para operar os recursos identificados no projeto, os dados enviados pelo
              formulário podem ser processados pelo Supabase, usado como banco de dados do
              CRM; pela infraestrutura que hospeda o site e sua API; e pela Meta, quando
              houver uso autorizado do Pixel ou recebimento de informações por serviços da
              Meta. O Google fornece as fontes carregadas pelo site. O acesso aos leads no
              painel administrativo usa autenticação e políticas de acesso do Supabase.
            </p>
            <p>
              Esses fornecedores podem processar dados em outros países, conforme a
              configuração dos serviços e suas operações. A localização efetiva, os
              contratos aplicáveis e o mecanismo de transferência internacional adotado
              não podem ser confirmados apenas pelo código. A MCA TECH deve validar essas
              informações e observar os requisitos dos arts. 33 a 36 da LGPD. Não
              identificamos outros fornecedores de análise ou publicidade no código
              examinado.
            </p>
          </section>

          <section id="retencao">
            <h2>7. Armazenamento, retenção e segurança</h2>
            <p>
              Os pedidos enviados com sucesso são armazenados no banco de dados do CRM
              operado com Supabase e podem ser acessados pela equipe administrativa
              autenticada. O código permite excluir leads pelo painel, mas não define um
              prazo de retenção nem uma rotina automática de exclusão. O prazo e o processo
              de descarte, inclusive cópias de segurança mantidas por fornecedores, devem
              ser definidos e confirmados pela MCA TECH; não presumimos um período nesta
              política.
            </p>
            <p>
              O projeto implementa autenticação no painel administrativo e regras de
              acesso no banco para restringir a consulta e a alteração de leads a perfis
              administrativos. A análise do código, por si só, não confirma criptografia
              em repouso, controles de acesso internos dos fornecedores, rotina de backups,
              monitoramento ou procedimento de resposta a incidentes. A MCA TECH deve
              verificar e documentar as medidas técnicas e administrativas efetivamente
              adotadas antes de publicar declarações adicionais sobre segurança.
            </p>
          </section>

          <section id="direitos">
            <h2>8. Direitos dos titulares</h2>
            <p>
              Nos termos do art. 18 da LGPD, você pode solicitar, conforme aplicável:
            </p>
            <ul>
              <li>confirmação da existência e acesso aos dados tratados;</li>
              <li>correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;</li>
              <li>portabilidade, observadas as regras da Autoridade Nacional de Proteção de Dados;</li>
              <li>eliminação dos dados tratados com consentimento, ressalvadas as hipóteses legais de conservação;</li>
              <li>informações sobre compartilhamento e sobre a possibilidade de negar consentimento;</li>
              <li>revogação do consentimento e revisão de decisões tomadas unicamente por tratamento automatizado, quando aplicável.</li>
            </ul>
            <p>
              Para exercer esses direitos ou tirar dúvidas, contate a MCA TECH pelo
              Instagram indicado acima enquanto não houver canal dedicado. A identidade
              poderá ser confirmada na medida necessária para proteger os dados. A
              solicitação será analisada conforme a LGPD, os direitos de terceiros e as
              obrigações legais aplicáveis.
            </p>
          </section>

          <section id="atualizacoes">
            <h2>9. Atualizações desta política</h2>
            <p>
              Esta política pode ser atualizada para refletir mudanças no site, nos
              serviços utilizados ou nas obrigações legais. A data no início da página
              indica a revisão mais recente. Mudanças relevantes devem ser comunicadas
              pelos canais adequados.
            </p>
          </section>

          <aside className="privacy-pending" aria-label="Informações a confirmar antes da publicação">
            <strong>Antes da publicação definitiva</strong>
            <p>
              Confirmar a razão social e os dados do controlador, fornecer canal direto
              para privacidade, validar o fluxo dos formulários Meta e do WhatsApp,
              identificar a região/contratos dos fornecedores e definir o prazo de
              retenção e os controles de segurança efetivamente adotados. Esta página não
              substitui a revisão jurídica da MCA TECH.
            </p>
          </aside>
        </div>
      </div>
    </article>
  );
}
