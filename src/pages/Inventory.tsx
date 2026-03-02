import { useEffect, useState } from "react";
import { Package, AlertTriangle, Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import API from "@/services/api";

const statusConfig = {
  "In Stock": { color: "text-success", bg: "bg-success" },
  "Low Stock": { color: "text-warning", bg: "bg-warning" },
  "Out of Stock": { color: "text-destructive", bg: "bg-destructive" },
};

const Inventory = () => {
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    item_name: "",
    category: "",
    quantity: "",
    unit: "",
    max_stock: "",
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    const res = await API.get("/inventory");
    setItems(res.data);
  };

  const handleQuantityChange = async (id: string, qty: number) => {
    await API.put(`/inventory/${id}`, { quantity: qty });
    fetchInventory();
  };

  const handleAddItem = async () => {
    await API.post("/inventory", {
      ...formData,
      quantity: Number(formData.quantity),
      max_stock: Number(formData.max_stock),
    });

    setShowModal(false);
    setFormData({
      item_name: "",
      category: "",
      quantity: "",
      unit: "",
      max_stock: "",
    });

    fetchInventory();
  };

  const filtered = items.filter((item) =>
    item.item_name.toLowerCase().includes(search.toLowerCase())
  );

  const critical = items.filter((i) => i.status === "Out of Stock").length;
  const low = items.filter((i) => i.status === "Low Stock").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading">Inventory</h1>
          <p className="text-muted-foreground mt-1">
            Track medical supplies and equipment
          </p>
        </div>
        <Button onClick={() => setShowModal(true)} className="gap-2">
          <Plus className="w-4 h-4" /> Add Item
        </Button>
      </div>

      {(critical > 0 || low > 0) && (
        <div className="flex gap-4">
          {critical > 0 && (
            <div className="bg-destructive/10 text-destructive px-4 py-2 rounded-lg">
              {critical} items critically low
            </div>
          )}
          {low > 0 && (
            <div className="bg-warning/10 text-warning px-4 py-2 rounded-lg">
              {low} items running low
            </div>
          )}
        </div>
      )}

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search inventory..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid gap-3">
        {filtered.map((item) => {
          const config = statusConfig[item.status];
          const percentage = Math.min(
            100,
            Math.round((item.quantity / item.max_stock) * 100)
          );

          return (
            <div key={item.id} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-5">
                <Package className="w-5 h-5 text-muted-foreground" />

                <div className="flex-1">
                  <p className="font-semibold">{item.item_name}</p>
                  <Progress value={percentage} className="h-1.5 mt-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.quantity} / {item.max_stock} {item.unit}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity - 1)
                    }
                    className="px-2 bg-muted rounded"
                  >
                    -
                  </button>

                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity + 1)
                    }
                    className="px-2 bg-muted rounded"
                  >
                    +
                  </button>
                </div>

                <span
                  className={cn(
                    "text-[10px] px-2.5 py-1 rounded-full",
                    `${config.bg}/10 ${config.color}`
                  )}
                >
                  {item.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 space-y-3">
            <h2 className="font-semibold">Add Inventory Item</h2>

            <Input
              placeholder="Item Name"
              onChange={(e) =>
                setFormData({ ...formData, item_name: e.target.value })
              }
            />

            <Input
              placeholder="Category"
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            />

            <Input
              type="number"
              placeholder="Initial Quantity"
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
            />

            <Input
              type="number"
              placeholder="Max Stock"
              onChange={(e) =>
                setFormData({ ...formData, max_stock: e.target.value })
              }
            />

            <Input
              placeholder="Unit (e.g. boxes, tablets)"
              onChange={(e) =>
                setFormData({ ...formData, unit: e.target.value })
              }
            />

            <Button onClick={handleAddItem}>Save</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;