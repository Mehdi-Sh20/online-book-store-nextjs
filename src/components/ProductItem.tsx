
export interface IProductItemProps {
  id: number;
  imageUrl?: string;
  title: string;
  author: string;
  narrated: string;
  description: string;
  price: number;
  source?: "products" | "popularBooks";
}

export interface IProductItem {
  total?: number;
  first: number | null;
  prev: number | null;
  next: number | null;
  last: number | null;
  pages: number;
  perPage: number;
  items: number | null;
  data: IProductItemProps[];
  users: IUserType[];
}

export interface IUserType {
  id?: string,
  email?: string,
  name?: string,
  password?: string,
}

export default function ProductItem({ id, imageUrl, title, author, narrated, price }: IProductItemProps) {
  
  return (
        
    <div className="w-full min-w-0 max-w-60 h-auto sm:h-full [365px] rounded-xl hover:bg-gray-50 transform transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-md bg-gray-100">
      <div className="relative w-full h-60 sm:h-60 lg:h-64">
        <img
          className="max-w-full h-full object-fill sm:object-fill rounded-t-xl "
          src={imageUrl || "/image/img-book.jpg"}
          alt={title}
          loading="lazy"
          width={300}
          height={300}
        />
      </div>
      <div className="pt-1 px-1 text-xs sm:text-sm">
        <h4 className="font-semibold line-clamp-1">{title}</h4>
        <p className=" text-theNamesLight flex">
          By:<span className="ml-2 font-serif text-stonAndSkyDark line-clamp-1">{author}</span>
        </p>
        <p className="text-theNamesLight flex">
          Narrated:<span className="ml-2 font-serif text-stonAndSkyDark line-clamp-1">{narrated}</span>
        </p>
        <p className=" text-theNamesLight">
          Price:<span className="font-mono text-base ml-7 text-stonAndSkyDark">£{price}</span>
        </p>
      </div>
    </div>
  );
}
