class Solution {
    public int evaluatePostfix(String exp) {
        if (exp == null || exp.isEmpty()) return 0;
        int[] stack = new int[exp.length()];
        int top = 0;
        for (int i = 0; i < exp.length(); i++) {
            char c = exp.charAt(i);
            if (Character.isWhitespace(c)) continue;
            if (c >= '0' && c <= '9') {
                stack[top++] = c - '0';
            } else {
                int b = stack[--top];
                int a = stack[--top];
                switch (c) {
                    case '+': stack[top++] = a + b; break;
                    case '-': stack[top++] = a - b; break;
                    case '*': stack[top++] = a * b; break;
                    case '/': stack[top++] = a / b; break;
                    case '^': stack[top++] = (int) Math.pow(a, b); break;
                }
            }
        }
        return top > 0 ? stack[top - 1] : 0;
    }
}
