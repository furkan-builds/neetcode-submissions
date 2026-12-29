/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    diameterOfBinaryTree(root: TreeNode | null): number {
        let maxDiameter = 0;

        const maxDepth = (root: TreeNode | null): number => {
            if (!root) return 0;

            const leftMax = maxDepth(root.left);
            const rightMax = maxDepth(root.right);

            maxDiameter = Math.max(maxDiameter, leftMax + rightMax);
            return 1 + Math.max(leftMax, rightMax);
        };

        maxDepth(root);
        return maxDiameter;
    }
}
