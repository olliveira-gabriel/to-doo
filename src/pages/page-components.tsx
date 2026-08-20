import Text from "../components/text.tsx"
import TranshIcon from "../assets/icons/Trash-Regular.svg?react"
import PlusIcon from "../assets/icons/Plus-Regular.svg?react"
import Icon from "../components/icon.tsx"
import Badge from "../components/badge.tsx"
import Button from "../components/button.tsx"
import ButtonIcon from "../components/button-icon.tsx"
import InputText from "../components/input-text.tsx"
import InputCheckBox from "../components/input-checkbox.tsx"
import Card from "../components/card.tsx"
import Container from "../components/container.tsx"
import Skeleton from "../components/skeleton.tsx"


export default function PageComponents(){
     return (
    <Container>
      <div className="grid gap-10">
        <div className="flex flex-col gap-5">
            <Text>ola mundo</Text>

        </div>
      </div>


      <div className="flex gap-1">
        <Icon svg={TranshIcon} className="fill-green-base"/>
      </div>

      <div className="flex gap-1" >
        <Badge variant="secondary">5</Badge>
        <Badge variant="primary">2 de 5</Badge>
        <Badge loading>2</Badge>
      </div>

      <div>
        <Button icon={PlusIcon}>Nova Tarefa</Button>
      </div>

      <div className="flex gap-1"> 
        <ButtonIcon icon={TranshIcon} variant="primary" />
        <ButtonIcon icon={TranshIcon} variant="secondary" />
        <ButtonIcon icon={TranshIcon}  variant="tertiary" />
        <ButtonIcon icon={TranshIcon} loading />
      </div>

      <div>
        <InputText/>

      </div>
      <div>
        <InputCheckBox />
        <InputCheckBox loading />
      </div>

      <div> <Card size="md"> salve</Card> </div>

      <div className="space-y-2"> <Skeleton className="h-6"/> </div>
    </Container>
  )
}
