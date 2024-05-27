import '../globals.css';
import type { AppProps } from 'next/app';
import MainLayout from '../header/MainLayout';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }: AppProps) {
    const router = useRouter();
    const noLayoutNeeded = router.pathname === '/exercise' || router.pathname === '/challenge';

    return (
        <>
            {noLayoutNeeded ? (
                <Component {...pageProps} />
            ) : (
                <MainLayout>
                    <Component {...pageProps} />
                </MainLayout>
            )}
        </>
    )
}

export default MyApp