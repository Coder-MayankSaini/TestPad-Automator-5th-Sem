import java.util.Scanner;
import java.math.BigInteger;

// Do NOT change the class name
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        if (n < 2) {
            System.out.println(-1);
            return;
        }
        BigInteger[] suffixProd = new BigInteger[n];
        suffixProd[n - 1] = BigInteger.valueOf(arr[n - 1]);
        for (int i = n - 2; i >= 0; i--) {
            suffixProd[i] = suffixProd[i + 1].multiply(BigInteger.valueOf(arr[i]));
        }
        long leftSum = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n - 1; i++) {
            leftSum += arr[i];
            if (BigInteger.valueOf(leftSum).equals(suffixProd[i + 1])) {
                if (out.length() > 0) out.append(' ');
                out.append(i);
            }
        }
        System.out.println(out.length() == 0 ? "-1" : out.toString());
    }
}
