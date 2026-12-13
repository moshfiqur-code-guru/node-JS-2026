import pino from "pino"
import dayjs from "dayjs";
const logger = pino({
    level:'debug',
    timestamp: () => `,"time":"${dayjs().format('DD-MM-YYYY HH:mm:ss')}"`,
    transport: {
        target: 'pino-pretty',
        options: {
            colorize: true,
            translateTime: 'SYS.standard',
            ignore: 'pid,hostname'
        }
    }
})
export default logger
