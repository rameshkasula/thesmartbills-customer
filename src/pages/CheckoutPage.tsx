import { useNavigate, useLocation } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { outletApi } from "@/api/outlet.api"
import {
  IconChevronLeft,
  IconShoppingCart,
  IconTrash,
  IconPlus,
  IconMinus,
  IconLock,
  IconArrowRight,
  IconSparkles,
  IconFileText,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useAppStore } from "@/lib/store"

export function CheckoutPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { cart, tableId, outletId, user, updateQuantity, removeFromCart } =
    useAppStore()

  const activeOutletId = outletId || "6a6ad0a2e4e7a85cfca45b7a"

  const { data: outlet } = useQuery({
    queryKey: ["outlet", activeOutletId],
    queryFn: () => outletApi.getOutlet(activeOutletId),
  })

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.menuItem.price * item.quantity,
    0
  )
  const taxPercent = outlet?.taxPercentage ?? 5
  const tax = cartTotal * (taxPercent / 100)
  const grandTotal = cartTotal + tax

  const handleBack = () => {
    if (tableId) {
      navigate(`/menuitems/${encodeURIComponent(tableId)}`)
    } else {
      navigate("/")
    }
  }

  const handleProceedToPayment = () => {
    if (user) {
      navigate("/payment")
    }
  }

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-background p-4 text-center">
        <div className="max-w-xs space-y-4">
          <div className="mx-auto flex h-16 w-16 animate-bounce items-center justify-center rounded-none bg-muted text-muted-foreground">
            <IconShoppingCart size={28} />
          </div>
          <h2 className="font-heading text-xl font-bold">Your cart is empty</h2>
          <p className="text-sm text-muted-foreground">
            Add delicious items to your order from the menu first.
          </p>
          <Button
            onClick={handleBack}
            className="w-full rounded-none bg-primary py-5 text-white shadow-md hover:bg-primary/95"
          >
            Go to Menu
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background pb-28">
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-border/80 bg-background/95 p-4 backdrop-blur-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBack}
          className="h-9 w-9 rounded-none"
        >
          <IconChevronLeft size={20} />
        </Button>
        <div>
          <h2 className="font-heading text-base font-bold tracking-tight">
            Review Order
          </h2>
          <p className="text-xs text-muted-foreground">
            Table ID:{" "}
            <span className="font-semibold text-primary">
              {tableId || "Not specified"}
            </span>
          </p>
        </div>
      </div>

      <div className="space-y-6 p-4">
        {/* Cart Items List */}
        <Card className="overflow-hidden rounded-none border border-border/80 shadow-sm">
          <CardHeader className="bg-muted/20 pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <IconShoppingCart size={18} className="text-primary" />
              Items Added ({cart.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-2">
            {cart.map((item) => (
              <div
                key={item.menuItem.id}
                className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
              >
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-foreground">
                    {item.menuItem.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    ₹{item.menuItem.price.toFixed(2)} each
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-none border border-border/60 bg-secondary p-0.5 shadow-sm">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 rounded-none text-secondary-foreground"
                      onClick={() =>
                        updateQuantity(item.menuItem.id, item.quantity - 1)
                      }
                    >
                      <IconMinus size={10} />
                    </Button>
                    <span className="px-2.5 text-xs font-bold">
                      {item.quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 rounded-none text-secondary-foreground"
                      onClick={() =>
                        updateQuantity(item.menuItem.id, item.quantity + 1)
                      }
                    >
                      <IconPlus size={10} />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-none text-destructive hover:bg-destructive/10 hover:text-destructive active:scale-95"
                    onClick={() => removeFromCart(item.menuItem.id)}
                  >
                    <IconTrash size={15} />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pricing Summary */}
        <Card className="overflow-hidden rounded-none border border-border/80 shadow-sm">
          <CardHeader className="bg-muted/20 pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <IconFileText size={18} className="text-muted-foreground" />
              Bill Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 pt-3 text-xs">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-medium text-foreground">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>GST & Restaurant Charges ({taxPercent}%)</span>
              <span className="font-medium text-foreground">
                ₹{tax.toFixed(2)}
              </span>
            </div>
            <div className="mt-3 flex justify-between border-t border-dashed border-border pt-2.5 text-sm font-bold">
              <span className="text-foreground">Grand Total</span>
              <span className="text-primary">₹{grandTotal.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Auth section */}
        {!user ? (
          <Card className="rounded-none border border-primary/20 bg-primary/5 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-1.5 text-sm font-bold text-primary">
                <IconLock size={16} /> Authentication Required
              </CardTitle>
              <CardDescription className="text-xs">
                You need to register or sign in to complete your order.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() =>
                  navigate("/auth", {
                    state: { from: location.pathname + location.search },
                  })
                }
                className="w-full cursor-pointer rounded-none bg-primary py-5 text-primary-foreground shadow-md transition-all hover:bg-primary/95 active:scale-[0.98]"
              >
                Sign In / Register with OTP
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="rounded-none border-emerald-500/20 bg-emerald-500/5 shadow-sm">
            <CardContent className="flex items-center justify-between p-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  <IconSparkles
                    size={14}
                    className="fill-emerald-600 dark:fill-emerald-400"
                  />
                  Logged in as {user.name}
                </div>
                {user.phone && (
                  <p className="text-xs text-muted-foreground">{user.phone}</p>
                )}
                {user.email && (
                  <p className="text-[10px] text-muted-foreground">
                    {user.email}
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/profile")}
                className="cursor-pointer rounded-none text-xs text-muted-foreground hover:bg-transparent hover:text-primary"
              >
                Manage Profile
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Footer Action Button */}
      {user && (
        <div className="animate-slide-up fixed right-0 bottom-16 left-0 z-20 mx-auto max-w-md border-t border-border/80 bg-background/90 p-4 backdrop-blur-md">
          <Button
            onClick={handleProceedToPayment}
            className="flex w-full items-center justify-center gap-2 rounded-none bg-primary py-6 font-semibold text-primary-foreground shadow-lg transition-all hover:scale-[1.01] hover:bg-primary/95 active:scale-[0.99]"
          >
            <span>Proceed to Payment</span>
            <IconArrowRight size={18} />
          </Button>
        </div>
      )}
    </div>
  )
}
