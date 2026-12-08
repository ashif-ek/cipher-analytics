import { useEffect, useState, useRef, useCallback } from 'react';

const useWebSockets = (onMessage) => {
    const [status, setStatus] = useState('connecting');
    const ws = useRef(null);
    const reconnectTimer = useRef(null);
    const reconnectDelay = useRef(1000);
    const onMessageRef = useRef(onMessage);
    const isMounted = useRef(true);

    // Keep the callback ref up to date without re-triggering effects
    useEffect(() => {
        onMessageRef.current = onMessage;
    }, [onMessage]);

    const connect = useCallback(() => {
        const token = localStorage.getItem('access_token');
        if (!token) {
            setStatus('unauthorized');
            return;
        }

        // Clear existing reconnect timer if any
        if (reconnectTimer.current) {
            clearTimeout(reconnectTimer.current);
        }

        const baseURL = import.meta.env.VITE_API_URL || '/api/';
        let wsUrl;
        
        if (baseURL.startsWith('http')) {
            const urlObj = new URL(baseURL);
            const wsProtocol = urlObj.protocol === 'https:' ? 'wss:' : 'ws:';
            wsUrl = `${wsProtocol}//${urlObj.host}/ws/notifications/?token=${token}`;
        } else {
            const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
            wsUrl = `${protocol}//${window.location.host}/ws/notifications/?token=${token}`;
        }
        
        console.log(`Attempting WebSocket connection (Delay: ${reconnectDelay.current}ms)`);
        ws.current = new WebSocket(wsUrl);

        ws.current.onopen = () => {
            console.log('WebSocket Connected');
            setStatus('connected');
            reconnectDelay.current = 1000; // Reset delay on success
        };

        ws.current.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (onMessageRef.current) onMessageRef.current(data);
        };

        ws.current.onclose = () => {
            console.log('WebSocket Disconnected');
            setStatus('disconnected');
            if (!isMounted.current) return;
            
            // Exponential Backoff Logic: 1s -> 2s -> 4s -> 8s -> max 30s
            const nextDelay = Math.min(reconnectDelay.current * 2, 30000);
            
            reconnectTimer.current = setTimeout(() => {
                if (!isMounted.current) return;
                reconnectDelay.current = nextDelay;
                connect();
            }, reconnectDelay.current);
        };

        ws.current.onerror = (err) => {
            console.error('WebSocket Error', err);
            ws.current.close();
        };
    }, []); // Empty dependency array: connect is now fully stable

    useEffect(() => {
        isMounted.current = true;
        connect();
        return () => {
            isMounted.current = false;
            if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
            if (ws.current) ws.current.close();
        };
    }, [connect]);

    return { status };
};

export default useWebSockets;
