import {serve} from "inngest/next";
import {inngest} from "@/inngest/client";
import { helloworld, meetingsProcesing } from "./functions";

export const {GET, POST, PUT} = serve({
    client: inngest,
    functions: [
        meetingsProcesing,
    ]
})

//11:07
