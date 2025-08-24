import {createAvatar} from "@dicebear/core";
import {botttsNeutral, initials} from "@dicebear/collection";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

interface GeneratedAvatarProps {
    className?: string;
    seed: string;
    variant?: "botttsNeutral" | "initials";
}

export const GeneratedAvatar = ({seed, className, variant}:GeneratedAvatarProps) => {
    let avatar;
    if(variant === "botttsNeutral") {
        avatar = createAvatar(botttsNeutral, {
            seed,
            size: 64,
        });
    }
    return(
        <Avatar className={cn(className)}>
            <AvatarImage src={avatar?.toDataUri()} alt="Avatar" />
            <AvatarFallback>{seed.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
    )
}
