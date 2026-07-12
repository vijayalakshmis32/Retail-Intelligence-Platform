function RevenueAnalytics() {

    const monthlySales = [
        { month: "Jan", amount: 40000 },
        { month: "Feb", amount: 65000 },
        { month: "Mar", amount: 52000 },
        { month: "Apr", amount: 72000 },
        { month: "May", amount: 58000 },
        { month: "Jun", amount: 90000 }
    ];

    return (

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

            <div className="flex justify-between items-center">

                <h2 className="text-xl font-semibold">

                    Revenue Analytics

                </h2>

                <span className="text-green-600 font-medium">

                    +18%

                </span>

            </div>

            <div className="mt-8 flex justify-between items-end h-64">

                {monthlySales.map((sale) => (

                    <div
                        key={sale.month}
                        className="flex flex-col items-center"
                    >

                        <div
                            className="w-10 bg-blue-600 rounded-t-md hover:bg-blue-700 transition"
                            style={{
                                height: `${sale.amount / 500}px`
                            }}
                        ></div>

                        <p className="mt-3 text-sm text-gray-500">

                            {sale.month}

                        </p>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default RevenueAnalytics;