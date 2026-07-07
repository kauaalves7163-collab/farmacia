import { LinkedinLogo } from "@phosphor-icons/react";

function Footer() {
    let data = new Date().getFullYear();

    return (
        <div className="flex justify-center bg-blue-900 text-white">
            <div className="container flex flex-col items-center py-4">
                <p className='text-xl font-bold'>
                    Farmácia kauãgen | Copyright: {data}
                </p>
                <p className='text-lg mt-2'>Acesse nossa rede social</p>
                <div className='flex gap-2 mt-2'>
                    <a href="https://www.linkedin.com/in/kauaalvesti" target="_blank" rel="noopener noreferrer">
                        <LinkedinLogo size={48} weight='bold' className="cursor-pointer hover:text-blue-300 transition-colors" />
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Footer;