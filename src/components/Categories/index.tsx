import { Category } from "../Category";
import { Heading } from "../Heading";
import { CategoryList, Container } from "./styles";

const categories = [
    {
        id: 'camisetas',
        displayName: 'Camisetas',
        icon: '/products/t-shirts/t-shirt.png',
    },
    {
        id: 'bolsas',
        displayName: 'Bolsas',
        icon: '/products/bags/bags.png',
    },
    {
        id: 'calcados',
        displayName: 'Calçados',
        icon: '/products/flootwears/footwear.png',
    },
    {
        id: 'calcas',
        displayName: 'Calças',
        icon: '/products/pants/pants.png',
    },
    {
        id: 'casacos',
        displayName: 'Casacos',
        icon: '/products/coats/coats.png',
    },
    {
        id: 'oculos',
        displayName: 'Óculos',
        icon: '/products/glasses/glasses.png',
    },
];

export const Categories = () => {
    return (<Container>
        <Heading>Busque por categoria:</Heading>
        <CategoryList>
            {categories.map(c => <li key={c.id}><Category name={c.displayName} image={c.icon} /></li>)}
        </CategoryList>
    </Container>)
}