import React, { useMemo } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const strength = useMemo(() => {
    if (!password) return 0;

    let score = 0;
    
    // Length check
    const hasMinLength = password.length >= 8;
    if (hasMinLength) score += 25;
    
    // Uppercase and lowercase check
    const hasUppercase = /[A-Z]/.test(password);
    if (hasUppercase) score += 25;
    
    const hasLowercase = /[a-z]/.test(password);
    if (hasLowercase) score += 25;
    
    // Number check
    const hasNumber = /[0-9]/.test(password);
    if (hasNumber) score += 25;
    
    return score;
  }, [password]);

  const strengthColor = useMemo(() => {
    if (strength < 50) return "bg-red-500";
    if (strength < 75) return "bg-yellow-500";
    return "bg-green-500";
  }, [strength]);

  // Check criteria
  const hasMinLength = password.length >= 8;
  const hasUpperLower = /[A-Z]/.test(password) && /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="text-xs text-muted-foreground mb-1">Password strength:</div>
      <div className="w-full bg-secondary/20 rounded-full h-1.5">
        <div
          className={cn("h-1.5 rounded-full transition-all", strengthColor)}
          style={{ width: `${strength}%` }}
        />
      </div>
      <div className="mt-1 text-xs text-muted-foreground">
        <ul className="space-y-1">
          <li className="flex items-center">
            <CheckCircle2 
              className={cn(
                "h-3 w-3 mr-1", 
                hasMinLength ? "text-green-500" : "text-muted"
              )} 
            />
            At least 8 characters
          </li>
          <li className="flex items-center">
            <CheckCircle2
              className={cn(
                "h-3 w-3 mr-1", 
                hasUpperLower ? "text-green-500" : "text-muted"
              )}
            />
            Upper & lowercase letters
          </li>
          <li className="flex items-center">
            <CheckCircle2
              className={cn(
                "h-3 w-3 mr-1", 
                hasNumber ? "text-green-500" : "text-muted"
              )}
            />
            At least one number
          </li>
        </ul>
      </div>
    </div>
  );
}
