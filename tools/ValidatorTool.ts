// .antigravity/tools/ValidatorTool.ts
import { execSync } from 'child_process';

export const qualityGuard = (filePath: string): { success: boolean; message: string } => {
  try {
    // Ejecutamos el linter y el compilador de forma síncrona
    execSync(`npx eslint ${filePath} --quiet`);
    execSync(`npx tsc --noEmit`);

    return {
      success: true,
      message: "El código cumple con los estándares Senior definidos."
    };
  } catch (error: any) {
    return {
      success: false,
      message: `Error de validación: ${error.stdout?.toString() || error.message}`
    };
  }
};
