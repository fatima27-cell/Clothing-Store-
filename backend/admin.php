
<?php

require_once 'config.php';

$message = "";

// Add or Update Product
if (isset($_POST['save_product'])) {

    $name = $_POST['name'];
    $price = $_POST['price'];
    $category = $_POST['category'];
    $description = $_POST['description'];
    $image_url = $_POST['image_url'];
    $stock = $_POST['stock'];

    if (!empty($_POST['id'])) {

        $sql = "UPDATE products SET
                name = ?, price = ?, category = ?,
                description = ?, image_url = ?, stock = ?
                WHERE id = ?";

        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $name, $price, $category,
            $description, $image_url, $stock,
            $_POST['id']
        ]);

        $message = "Product updated successfully!";

    } else {

        $sql = "INSERT INTO products
                (name, price, category, description, image_url, stock)
                VALUES (?, ?, ?, ?, ?, ?)";

        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $name, $price, $category,
            $description, $image_url, $stock
        ]);

        $message = "Product added successfully!";
    }
}

// Delete Product
if (isset($_GET['delete'])) {

    $stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
    $stmt->execute([$_GET['delete']]);

    $message = "Product deleted successfully!";
}

// Get Product for Editing
$editProduct = null;

if (isset($_GET['edit'])) {

    $stmt = $pdo->prepare("SELECT * FROM products WHERE id = ?");
    $stmt->execute([$_GET['edit']]);

    $editProduct = $stmt->fetch(PDO::FETCH_ASSOC);
}

// Get All Products
$stmt = $pdo->query("SELECT * FROM products ORDER BY id DESC");
$products = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html>
<head>
    <title>Clothing Store Admin Panel</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 30px;
            background: #f5f5f5;
        }

        h1, h2 {
            text-align: center;
        }

        form, table {
            background: white;
            padding: 20px;
            margin: 20px auto;
            max-width: 900px;
            width: 100%;
            border-collapse: collapse;
        }

        input, select, textarea {
            width: 100%;
            padding: 10px;
            margin: 8px 0 15px;
            box-sizing: border-box;
        }

        button {
            background: #222;
            color: white;
            padding: 10px 20px;
            border: none;
            cursor: pointer;
        }

        table th, table td {
            padding: 12px;
            border: 1px solid #ddd;
            text-align: left;
        }

        th {
            background: #222;
            color: white;
        }

        a {
            margin-right: 10px;
        }

        .message {
            text-align: center;
            color: green;
        }
    </style>
</head>
<body>

<h1>Clothing Store Admin Panel</h1>

<?php if ($message): ?>
    <p class="message">
        <?php echo htmlspecialchars($message); ?>
    </p>
<?php endif; ?>

<h2><?php echo $editProduct ? "Edit Product" : "Add New Product"; ?></h2>

<form method="POST">

    <input type="hidden" name="id"
        value="<?php echo htmlspecialchars($editProduct['id'] ?? ''); ?>">

    <label>Product Name</label>
    <input type="text" name="name" required
        value="<?php echo htmlspecialchars($editProduct['name'] ?? ''); ?>">

    <label>Price</label>
    <input type="number" name="price" step="0.01" min="0" required
        value="<?php echo htmlspecialchars($editProduct['price'] ?? ''); ?>">

    <label>Category</label>
    <select name="category" required>
        <option value="Men" <?php echo (($editProduct['category'] ?? '') === 'Men') ? 'selected' : ''; ?>>Men</option>
        <option value="Women" <?php echo (($editProduct['category'] ?? '') === 'Women') ? 'selected' : ''; ?>>Women</option>
    </select>

    <label>Description</label>
    <textarea name="description"><?php echo htmlspecialchars($editProduct['description'] ?? ''); ?></textarea>

    <label>Image URL</label>
    <input type="text" name="image_url"
        value="<?php echo htmlspecialchars($editProduct['image_url'] ?? ''); ?>">

    <label>Stock</label>
    <input type="number" name="stock" min="0"
        value="<?php echo htmlspecialchars($editProduct['stock'] ?? '10'); ?>">

    <button type="submit" name="save_product">
        <?php echo $editProduct ? "Update Product" : "Add Product"; ?>
    </button>

</form>

<h2>All Products</h2>

<table>
    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Price</th>
        <th>Category</th>
        <th>Stock</th>
        <th>Actions</th>
    </tr>

    <?php foreach ($products as $product): ?>
        <tr>
            <td><?php echo htmlspecialchars($product['id']); ?></td>
            <td><?php echo htmlspecialchars($product['name']); ?></td>
            <td>Rs. <?php echo htmlspecialchars($product['price']); ?></td>
            <td><?php echo htmlspecialchars($product['category']); ?></td>
            <td><?php echo htmlspecialchars($product['stock']); ?></td>
            <td>
                <a href="?edit=<?php echo urlencode($product['id']); ?>">Edit</a>
                <a href="?delete=<?php echo urlencode($product['id']); ?>"
                   onclick="return confirm('Are you sure you want to delete this product?')">
                    Delete
                </a>
            </td>
        </tr>
    <?php endforeach; ?>

</table>

</body>
</html>
