import React, { useContext, useMemo, useState } from 'react'
import { FaTrash } from "react-icons/fa6";
import { HiMiniPlusCircle } from "react-icons/hi2";
import { AiFillMinusCircle } from "react-icons/ai";
import { FaShoppingCart } from "react-icons/fa";
import ProductsContext from '../../contextProduct/ContextProduct';
import ShowAlert from '../ShowMessageAlert/ShowAlert';
import { FaBoxOpen } from 'react-icons/fa';
import ShowToast from '../ShowToast/ShowToast';
export default function ShoppingCartUser() {
    const [countryValue, setCountryValue] = useState('')
    const [isCountryValue, isSetCountryValue] = useState(false)
    const [numberProduct, setNumberProduct] = useState(false)
    const [cityValue, setCityValue] = useState('')
    const [isCityValue, isSetCityValue] = useState(false)
    
    const context = useContext(ProductsContext);
    const deleteProduct = (Product) => {
        let isProduct = context.shoppingCart.some(item => item.id == Product.id)
        if (isProduct) {
            context.setShoppingCart(prev => prev.filter(item => item.id !== Product.id))
        }
    }
    const minusProductCount = (Product) => {
        context.setShoppingCart(prevCount => {
            if (prevCount[0].count == 1) {
                setNumberProduct(true)
                setTimeout(() => {
                    setNumberProduct(false)
                }, 2000);
                return prevCount;
            }
            else {
                const newCount = prevCount.map(item => {
                    if (item.id == Product.id) {
                        let updateCount = item.count - 1;
                        let productSum = Number(item.total - item.price);
                        return {
                            ...item,
                            count: updateCount,
                            total: productSum
                        }
                    }
                    return item
                })
                return newCount
            }
        })
    }
    const plusProductCount = (Product) => {
        context.setShoppingCart(prevCount => {
            const newCount = prevCount.map(item => {
                if (item.id == Product.id) {
                    const updateCount = item.count + 1
                    return {
                        ...item,
                        count: updateCount,
                        total: Number(updateCount * item.price)
                    }
                }
                return item
            })
            return newCount
        })
    }
    const totalProduct = useMemo(() => {
        return context.shoppingCart.reduce((sum, product) => sum + (product.total || 0), 0)
    }, [context.shoppingCart])
    const sumbitPayment = (e) => {
        e.preventDefault()
        if (countryValue == '') {
            isSetCountryValue(true)
            setTimeout(() => {
                isSetCountryValue(false)

            }, 2000);
        }
        else if (cityValue == '') {
            isSetCityValue(true)
            setTimeout(() => {
                isSetCityValue(false)
            }, 2000);
        }
        else {
            context.setShowToast(true)

        }
    }
    return (
        <>
            {!context.shoppingCart.length ? (
                <div className='w-full h-screen flex justify-center items-center flex-col'>
                    <FaBoxOpen className='max-w-[300px] w-full h-full max-h-[300px]' />
                    <p className='text-3xl font-bold text-center'>Your shopping cart is empty.</p>
                </div>
            ) : (
                <div className='container mx-auto max-w-[1280px] my-24 grid grid-cols-3 gap-6'>
                    <div className='col-span-3 lg:col-span-2'>
                        <div class="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                            <table class="w-full text-sm text-left rtl:text-right text-body">
                                <thead class="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                                    <tr>
                                        <th scope="col" class="px-6 py-3 font-bold text-base">
                                            <span></span>
                                        </th>
                                        <th scope="col" class="px-6 py-3 font-bold text-base">
                                            Product
                                        </th>
                                        <th scope="col" class="px-6 py-3 font-bold text-base">
                                            Quantity
                                        </th>
                                        <th scope="col" class="px-6 py-3 font-bold text-base">
                                            Price
                                        </th>
                                        <th scope="col" class="px-6 py-3 font-bold text-base">
                                            Total
                                        </th>
                                        <th scope="col" class="px-6 py-3 font-bold text-base">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {context.shoppingCart.map(item => (

                                        <tr class="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium whitespace-nowrap">
                                            <td class="md:p-4">
                                                <img src={item.image} class="w-24 max-w-full max-h-full" alt="iPhone 12" />
                                            </td>
                                            <td class="text-lg px-6 py-4 font-light text-gray-300 text-heading">
                                                {item.title}
                                            </td>
                                            <td class="text-lg px-3 py-4">
                                                <div class="max-w-xs mx-auto">
                                                    <div class="relative flex  text-xl gap-2">
                                                        <button className='hover:text-coustom-purple transition duration-150 ease-in' onClick={() => minusProductCount(item)}>
                                                            <AiFillMinusCircle size={22} />
                                                        </button>
                                                        <span className='text-lg'>{item.count}</span>
                                                        <button
                                                            onClick={() => plusProductCount(item)}
                                                            className='hover:text-coustom-purple transition duration-150 ease-in'>
                                                            <HiMiniPlusCircle size={22} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="text-lg px-7 py-4 font-light text-gray-300 text-heading">
                                                ${item.price}
                                            </td>
                                            <td class="text-lg px-7 py-4 font-light text-gray-300 text-heading">
                                                ${item.total}
                                            </td>
                                            <td class="px-8 py-4">
                                                <button onClick={() => deleteProduct(item)}>
                                                    <FaTrash size={20} className='hover:text-coustom-purple transition duration-150 ease-in' />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className='col-span-3 lg:col-span-1 border border-gray-300'>
                        <div className='p-10 flex flex-col gap-8 text-xl font-medium '>
                            <h1>Cart Totals</h1>
                            <div className='flex gap-5 border-b border-gray-300 border-dashed items-center'>
                            </div>
                            <form onSubmit={(e) => sumbitPayment(e)}>
                                <div className='flex gap-5 border-b pb-6 border-dashed'>
                                    <span className='text-xl'>Place of delivery:</span>
                                    <div className='flex flex-col'>
                                        <div class="max-w-sm mx-auto flex flex-col gap-4">
                                            <label for="countries" class=" text-xl font-normal">Calculate Shipping</label>
                                            <select id="countries" class="block w-full mt-2 px-3 py-2.5 border text-base bg-black/10 rounded-sm font-normal" value={countryValue} onChange={(e) => setCountryValue(e.target.value)}>
                                                <option className='bg-black font-normal text-sm' value=''>Choose a country</option>
                                                <option className='bg-black font-normal text-sm' value="US">United States</option>
                                                <option className='bg-black font-normal text-sm' value="CA">Canada</option>
                                                <option className='bg-black font-normal text-sm' value="FR">France</option>
                                                <option className='bg-black font-normal text-sm' value="DE">Germany</option>
                                            </select>
                                            <input id="countries" class="block w-full mt-2 px-3 py-2.5  border  text-xl bg-black/10 rounded-sm font-normal" placeholder='city' value={cityValue} onChange={(e) => setCityValue(e.target.value)} />
                                            <input id="countries" class="block w-full mt-2 px-3 py-2.5  border  text-xl bg-black/10 rounded-sm font-normal" placeholder='postCode/Zip' />
                                        </div>
                                    </div>
                                </div>
                                <div className='flex justify-start items-center my-5'>
                                    <h1 className='text-lg font-bold'>Total:</h1>
                                    <h1 className='mx-auto text-base font-normal'>${totalProduct}</h1>
                                </div>
                                <div className='items-center gap-2 w-full mx-auto flex justify-center relative bg-[#363636] py-2 h-12  max-w-[185px] hover:bg-coustom-purple transition duration-150 ease-in rounded-xl'>
                                    <FaShoppingCart size={18} />
                                    <button>Payment</button>
                                </div>
                            </form>
                        </div>
                    </div>
                    {/* Product display error less than one */}
                    {numberProduct && (
                        <ShowAlert>
                            The number of products cannot be less than one.
                        </ShowAlert>

                    )}
                    {/* Product display error less than one */}

                    {isCountryValue && (
                        <ShowAlert>
                            Please select your destination country.
                        </ShowAlert>
                    )}
                    {isCityValue && (
                        <ShowAlert>
                            Please select your destination city.
                        </ShowAlert>
                    )}

                    {context.showToast && (
                        <ShowToast>
                            Purchased successfully
                        </ShowToast>
                    )}
                    {/* ShowToast */}
                </div>
            )}
        </>
    )
}
