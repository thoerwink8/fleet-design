import { useEffect, useState } from 'react';
/** Below the `md` breakpoint: panels come up from the bottom instead of in from the side. */
export function useIsMobile() {
    const [on, set] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(max-width: 767px)').matches);
    useEffect(() => {
        const q = matchMedia('(max-width: 767px)');
        const see = () => set(q.matches);
        see();
        q.addEventListener('change', see);
        return () => q.removeEventListener('change', see);
    }, []);
    return on;
}
