import { navigate } from "expo-router/build/global-state/routing"
import { Text, ScrollView, TouchableOpacity, View } from "react-native"

export default function Termos() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-7 py-5">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-magenta font-heading text-3xl">
            termos e condições
          </Text>
          <TouchableOpacity onPress={() => navigate("/config")}>
            <View className="flex-row gap-1 items-center pt-1">
              <Text className="text-magenta font-medium">voltar</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text className="text-magenta font-heading text-xl mb-4 pt-6">
          Bem-vinda(o) ao O Closet!
        </Text>

        <Text className="text-magenta text-lg mb-4">
          Estes Termos e Condições de Uso ("Termos") regem o seu acesso e uso da
          plataforma O Closet ("Plataforma"), que conecta pessoas que desejam
          alugar peças de vestuário e acessórios ("Locatários") com aquelas que
          desejam disponibilizar suas próprias peças para aluguel ("Locadores").
        </Text>

        <Text className="text-magenta text-lg mb-4">
          Ao se cadastrar e utilizar nossos serviços, você concorda
          integralmente com as condições estabelecidas neste documento. Por
          favor, leia com atenção.
        </Text>

        <Text className="text-magenta text-lg mb-4 font-heading">
          1. Objeto do Serviço
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              1.1.{" "}
            </Text>
            A plataforma O Closet atua como uma intermediária, fornecendo um
            espaço online para que Locadores e Locatários possam negociar o
            aluguel de peças de vestuário de forma descentralizada.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              1.2.{" "}
            </Text>
            <Text className="text-magenta text-lg mb-4">
              O Closet não é proprietário das peças, não as armazena e não
              participa diretamente da transação de aluguel entre os usuários.
              Nosso papel é facilitar essa conexão com segurança e tecnologia.
            </Text>
          </Text>
        </View>

        <Text className="text-magenta text-xl mb-4 font-heading mt-4">
          2. Cadastro e Conta de Usuário
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              2.1.{" "}
            </Text>
            Para utilizar a plataforma, é necessário ser maior de 18 anos e
            realizar um cadastro, fornecendo informações verdadeiras, precisas e
            atualizadas.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              2.2.{" "}
            </Text>
            Cada usuário é responsável pela segurança de sua senha e por todas
            as atividades realizadas em sua conta. Qualquer uso não autorizado
            deve ser imediatamente comunicado à nossa equipe.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              2.3.{" "}
            </Text>
            O Closet se reserva o direito de solicitar validações adicionais de
            identidade para garantir a segurança da comunidade.
          </Text>
        </View>

        <Text className="text-magenta text-xl mb-4 font-heading mt-4">
          3. Obrigações do Usuário Locador (Dono da Peça)
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              3.1. Anúncio da Peça:{" "}
            </Text>
            O Locador se compromete a:
          </Text>

          <View className="ml-4">
            <View className="flex-row mb-2">
              <Text className="text-magenta text-lg pr-2">•</Text>
              <Text className="text-magenta text-lg flex-1">
                Fornecer descrições detalhadas e honestas sobre a peça,
                incluindo marca, tamanho, medidas, material e estado de
                conservação.
              </Text>
            </View>

            <View className="flex-row mb-2">
              <Text className="text-magenta text-lg pr-2">•</Text>
              <Text className="text-magenta text-lg flex-1">
                Publicar fotos reais, nítidas e de alta qualidade que
                representem fielmente o estado atual da peça.
              </Text>
            </View>

            <View className="flex-row mb-4">
              <Text className="text-magenta text-lg pr-2">•</Text>
              <Text className="text-magenta text-lg flex-1">
                Apontar de forma transparente qualquer avaria, defeito ou ajuste
                que a peça possua.
              </Text>
            </View>
          </View>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              3.2. Higiene e Conservação:{" "}
            </Text>
            A peça deve ser enviada ao Locatário devidamente higienizada, limpa,
            passada e em perfeitas condições de uso.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              3.3. Disponibilidade:{" "}
            </Text>
            O Locador deve manter seu calendário de disponibilidade atualizado e
            honrar as reservas confirmadas.
          </Text>
        </View>

        <Text className="text-magenta text-xl mb-4 font-heading mt-4">
          4. Obrigações do Usuário Locatário (Quem Aluga a Peça)
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              4.1. Uso da Peça:{" "}
            </Text>
            O Locatário se compromete a utilizar a peça com o máximo de cuidado
            e zelo, como se fosse sua, exclusivamente para uso pessoal.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              4.2. Devolução:{" "}
            </Text>
            A peça deve ser devolvida na data acordada e no mesmo estado de
            conservação em que foi recebida. Recomenda-se que a devolução seja
            feita sem lavar a peça, para evitar danos por manuseio inadequado de
            tecidos delicados. A limpeza fica a cargo do Locador.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              4.3. Comunicação:{" "}
            </Text>
            Qualquer dano, mancha ou imprevisto ocorrido com a peça durante o
            período de aluguel deve ser comunicado imediatamente ao Locador
            através do chat da plataforma.
          </Text>
        </View>

        <Text className="text-magenta text-xl mb-4 font-heading mt-4">
          5. Pagamentos, Taxas e Monetização
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              5.1. Taxa de Serviço:{" "}
            </Text>
            O Closet cobrará uma taxa de serviço percentual sobre o valor de
            cada aluguel bem-sucedido, como forma de remuneração pela
            intermediação, segurança e manutenção da plataforma. Esta taxa será
            informada de forma clara no momento da transação.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              5.2. Processamento de Pagamento:{" "}
            </Text>
            Todos os pagamentos são processados por meio de um gateway de
            pagamento seguro. O valor do aluguel pago pelo Locatário fica retido
            pela plataforma e é repassado ao Locador em até 72 horas após a
            confirmação de que a peça foi devolvida em conformidade.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              5.3. Depósito de Segurança (Caução):{" "}
            </Text>
            O Locador poderá definir um valor de depósito de segurança para suas
            peças. Este valor ficará retido no cartão de crédito do Locatário e
            será estornado integralmente após a devolução da peça sem avarias.
          </Text>
        </View>

        <Text className="text-magenta text-xl mb-4 font-heading mt-4">
          6. Política de Danos, Atrasos e Cancelamentos
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              6.1. Avarias Leves:{" "}
            </Text>
            Pequenos danos passíveis de reparo (ex: botão caído, mancha simples)
            serão avaliados, e o custo do conserto será deduzido do depósito de
            segurança ou cobrado do Locatário.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              6.2. Avarias Graves ou Perda:{" "}
            </Text>
            Em caso de dano irreparável, perda ou extravio da peça, o Locatário
            deverá arcar com o valor de mercado da peça, a ser definido pelo
            Locador no momento do cadastro do item, descontando-se o valor já
            pago pelo aluguel.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              6.3. Atraso na Devolução:{" "}
            </Text>
            O atraso na devolução da peça implicará em uma multa diária,
            correspondente a 25% do valor do aluguel, até que a devolução seja
            efetuada.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              6.4. Cancelamento:{" "}
            </Text>
            {"\n"}• <Text className="font-heading">Pelo Locatário:</Text> O
            cancelamento com mais de 7 dias de antecedência da data de início do
            aluguel garante o reembolso total. Cancelamentos com menos de 7 dias
            terão reembolso de 50% do valor.
            {"\n"}• <Text className="font-heading">Pelo Locador:</Text> O
            cancelamento injustificado por parte do Locador pode impactar sua
            reputação na plataforma. Em caso de recorrência, a conta poderá ser
            suspensa.
          </Text>
        </View>

        <Text className="text-magenta text-xl mb-4 font-heading mt-4">
          7. Avaliações e Resolução de Disputas
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              7.1.{" "}
            </Text>
            Ao final de cada aluguel, ambas as partes são incentivadas a deixar
            uma avaliação honesta sobre a experiência. As avaliações são
            fundamentais para a confiança e reputação da comunidade.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              7.2.{" "}
            </Text>
            Qualquer desacordo entre as partes deve ser primeiramente tratado
            através do chat da plataforma. Caso não haja resolução, a equipe O
            Closet poderá ser acionada para mediar o conflito, baseando-se nas
            evidências apresentadas (fotos, conversas, etc.). A decisão da
            mediação será final.
          </Text>
        </View>

        <Text className="text-magenta text-xl mb-4 font-heading mt-4">
          8. Disposições Finais
        </Text>

        <View className="ml-4">
          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              8.1.{" "}
            </Text>
            O Closet se reserva o direito de alterar estes Termos a qualquer
            momento. Os usuários serão notificados sobre quaisquer mudanças
            significativas.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              8.2.{" "}
            </Text>
            A plataforma não se responsabiliza pela conduta dos seus usuários
            fora do ambiente online, nem pela qualidade, segurança ou legalidade
            dos itens anunciados.
          </Text>

          <Text className="text-magenta text-lg mb-4">
            <Text className="text-magenta text-lg mb-4 font-heading">
              8.3.{" "}
            </Text>
            Estes Termos são regidos pelas leis da República Federativa do
            Brasil.
          </Text>
        </View>

        <View className="h-20" />
      </View>
    </ScrollView>
  )
}
