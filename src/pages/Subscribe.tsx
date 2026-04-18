import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Check, Mail } from "lucide-react";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";

interface SubscriptionForm {
    firstName: string;
    lastName: string;
    email: string;
    dietaryPreferences: string[];
    howYouHeard: string;
    frequency: string;
    allowMarketing: boolean;
    agreeToTerms: boolean;
}

const DIETARY_OPTIONS = [
    "Vegetarian",
    "Vegan",
    "Gluten-Free",
    "Dairy-Free",
    "Keto",
];

interface Subscriber extends SubscriptionForm {
    id: string;
    subscribedAt: string;
}

export default function Subscribe() {
    const [submitted, setSubmitted] = useState(false);
    const [subscribers, setSubscribers] = useState<Subscriber[]>(() => {
        const stored = localStorage.getItem("newsletter-subscribers");
        return stored ? JSON.parse(stored) : [];
    });

    const {
        register,
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<SubscriptionForm>({
        mode: "onBlur",
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            dietaryPreferences: [],
            howYouHeard: "search-engine",
            frequency: "weekly",
            allowMarketing: true,
            agreeToTerms: false,
        },
    });

    const onSubmit = async (data: SubscriptionForm) => {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const subscriber: Subscriber = {
            ...data,
            id: Date.now().toString(),
            subscribedAt: new Date().toISOString(),
        };

        const updated = [...subscribers, subscriber];
        localStorage.setItem("newsletter-subscribers", JSON.stringify(updated));
        console.log("New subscriber:", subscriber);
        setSubscribers(updated);
        setSubmitted(true);
        reset();

        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <Layout>
            <div
                style={{
                    maxWidth: "80rem",
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",
                    paddingTop: "3rem",
                    paddingBottom: "1rem",
                }}>
                <BackButton bb="Back to recipes" />
            </div>
            <div
                style={{
                    maxWidth: "48rem",
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",

                    paddingBottom: "3rem",
                }}>
                <div style={{ marginBottom: "2rem" }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            marginBottom: "1rem",
                        }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "3rem",
                                height: "3rem",
                                backgroundColor: "rgba(255, 140, 66, 0.1)",
                                borderRadius: "var(--radius)",
                            }}>
                            <Mail color="var(--primary)" size={24} />
                        </div>
                        <h1
                            style={{
                                fontSize: "2rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                                margin: 0,
                            }}>
                            Subscribe to Our Newsletter
                        </h1>
                    </div>
                    <p
                        style={{
                            fontSize: "1.125rem",
                            color: "var(--muted-fg)",
                            marginTop: "0.5rem",
                        }}>
                        Join thousands of food lovers and get delicious recipes,
                        cooking tips, and exclusive offers delivered to your
                        inbox.
                    </p>
                </div>

                {submitted && (
                    <div
                        style={{
                            backgroundColor: "rgba(34, 197, 94, 0.1)",
                            border: "1px solid #22c55e",
                            borderRadius: "var(--radius)",
                            padding: "1rem",
                            marginBottom: "2rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            animation: "slideDown 0.3s ease",
                        }}>
                        <Check size={20} color="#22c55e" />
                        <div>
                            <p
                                style={{
                                    fontWeight: "bold",
                                    color: "#22c55e",
                                    margin: 0,
                                }}>
                                Successfully subscribed!
                            </p>
                            <p
                                style={{
                                    fontSize: "0.875rem",
                                    color: "var(--muted-fg)",
                                    marginTop: "0.25rem",
                                }}>
                                Welcome to our community! Check your email for
                                confirmation. Total subscribers:{" "}
                                {subscribers.length}
                            </p>
                        </div>
                        <style>
                            {`
                @keyframes slideDown {
                  from {
                    opacity: 0;
                    transform: translateY(-10px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
              `}
                        </style>
                    </div>
                )}

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.5rem",
                    }}>
                    {/* Name Fields */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "1rem",
                        }}>
                        {/* First Name */}
                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontSize: "0.875rem",
                                    fontWeight: "600",
                                    color: "var(--fg)",
                                    marginBottom: "0.5rem",
                                }}>
                                First Name *
                            </label>
                            <input
                                {...register("firstName", {
                                    required: "First name is required",
                                    minLength: {
                                        value: 2,
                                        message:
                                            "First name must be at least 2 characters",
                                    },
                                    maxLength: {
                                        value: 50,
                                        message:
                                            "First name must be less than 50 characters",
                                    },
                                    pattern: {
                                        value: /^[a-zA-Z\s'-]+$/,
                                        message:
                                            "First name can only contain letters, spaces, hyphens, and apostrophes",
                                    },
                                })}
                                type="text"
                                placeholder="John"
                                style={{
                                    width: "100%",
                                    padding: "0.75rem",
                                    borderRadius: "var(--radius)",
                                    border: `1px solid ${
                                        errors.firstName
                                            ? "var(--destructive)"
                                            : "var(--border)"
                                    }`,
                                    backgroundColor: "var(--card)",
                                    color: "var(--fg)",
                                    fontSize: "1rem",
                                    transition: "border-color 0.2s ease",
                                    boxSizing: "border-box",
                                }}
                                onFocus={(e) => {
                                    if (!errors.firstName) {
                                        (
                                            e.currentTarget as HTMLInputElement
                                        ).style.borderColor = "var(--primary)";
                                    }
                                }}
                                onBlur={(e) => {
                                    (
                                        e.currentTarget as HTMLInputElement
                                    ).style.borderColor = errors.firstName
                                        ? "var(--destructive)"
                                        : "var(--border)";
                                }}
                            />
                            {errors.firstName && (
                                <p
                                    style={{
                                        fontSize: "0.875rem",
                                        color: "var(--destructive)",
                                        marginTop: "0.25rem",
                                    }}>
                                    {errors.firstName.message}
                                </p>
                            )}
                        </div>

                        {/* Last Name */}
                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontSize: "0.875rem",
                                    fontWeight: "600",
                                    color: "var(--fg)",
                                    marginBottom: "0.5rem",
                                }}>
                                Last Name *
                            </label>
                            <input
                                {...register("lastName", {
                                    required: "Last name is required",
                                    minLength: {
                                        value: 2,
                                        message:
                                            "Last name must be at least 2 characters",
                                    },
                                    maxLength: {
                                        value: 50,
                                        message:
                                            "Last name must be less than 50 characters",
                                    },
                                    pattern: {
                                        value: /^[a-zA-Z\s'-]+$/,
                                        message:
                                            "Last name can only contain letters, spaces, hyphens, and apostrophes",
                                    },
                                })}
                                type="text"
                                placeholder="Doe"
                                style={{
                                    width: "100%",
                                    padding: "0.75rem",
                                    borderRadius: "var(--radius)",
                                    border: `1px solid ${
                                        errors.lastName
                                            ? "var(--destructive)"
                                            : "var(--border)"
                                    }`,
                                    backgroundColor: "var(--card)",
                                    color: "var(--fg)",
                                    fontSize: "1rem",
                                    transition: "border-color 0.2s ease",
                                    boxSizing: "border-box",
                                }}
                                onFocus={(e) => {
                                    if (!errors.lastName) {
                                        (
                                            e.currentTarget as HTMLInputElement
                                        ).style.borderColor = "var(--primary)";
                                    }
                                }}
                                onBlur={(e) => {
                                    (
                                        e.currentTarget as HTMLInputElement
                                    ).style.borderColor = errors.lastName
                                        ? "var(--destructive)"
                                        : "var(--border)";
                                }}
                            />
                            {errors.lastName && (
                                <p
                                    style={{
                                        fontSize: "0.875rem",
                                        color: "var(--destructive)",
                                        marginTop: "0.25rem",
                                    }}>
                                    {errors.lastName.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                fontSize: "0.875rem",
                                fontWeight: "600",
                                color: "var(--fg)",
                                marginBottom: "0.5rem",
                            }}>
                            Email Address *
                        </label>
                        <input
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message:
                                        "Please enter a valid email address",
                                },
                            })}
                            type="email"
                            placeholder="john.doe@example.com"
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                borderRadius: "var(--radius)",
                                border: `1px solid ${
                                    errors.email
                                        ? "var(--destructive)"
                                        : "var(--border)"
                                }`,
                                backgroundColor: "var(--card)",
                                color: "var(--fg)",
                                fontSize: "1rem",
                                transition: "border-color 0.2s ease",
                                boxSizing: "border-box",
                            }}
                            onFocus={(e) => {
                                if (!errors.email) {
                                    (
                                        e.currentTarget as HTMLInputElement
                                    ).style.borderColor = "var(--primary)";
                                }
                            }}
                            onBlur={(e) => {
                                (
                                    e.currentTarget as HTMLInputElement
                                ).style.borderColor = errors.email
                                    ? "var(--destructive)"
                                    : "var(--border)";
                            }}
                        />
                        {errors.email && (
                            <p
                                style={{
                                    fontSize: "0.875rem",
                                    color: "var(--destructive)",
                                    marginTop: "0.25rem",
                                }}>
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Dietary Preferences */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                fontSize: "0.875rem",
                                fontWeight: "600",
                                color: "var(--fg)",
                                marginBottom: "0.75rem",
                            }}>
                            Dietary Preferences (Select at least 1) *
                        </label>
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "0.75rem",
                            }}>
                            <Controller
                                name="dietaryPreferences"
                                control={control}
                                rules={{
                                    validate: (value) =>
                                        value.length > 0 ||
                                        "Select at least one dietary preference",
                                }}
                                render={({ field }) => (
                                    <>
                                        {DIETARY_OPTIONS.map((option) => (
                                            <label
                                                key={option}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "0.5rem",
                                                    padding: "0.5rem 0.75rem",
                                                    borderRadius: "9999px",
                                                    backgroundColor:
                                                        field.value.includes(
                                                            option,
                                                        )
                                                            ? "var(--primary)"
                                                            : "var(--muted)",
                                                    color: field.value.includes(
                                                        option,
                                                    )
                                                        ? "white"
                                                        : "var(--fg)",
                                                    cursor: "pointer",
                                                    transition: "all 0.2s ease",
                                                    fontWeight:
                                                        field.value.includes(
                                                            option,
                                                        )
                                                            ? "600"
                                                            : "500",
                                                }}
                                                onMouseEnter={(e) => {
                                                    const el =
                                                        e.currentTarget as HTMLLabelElement;
                                                    if (
                                                        !field.value.includes(
                                                            option,
                                                        )
                                                    ) {
                                                        el.style.backgroundColor =
                                                            "var(--border)";
                                                    }
                                                }}
                                                onMouseLeave={(e) => {
                                                    const el =
                                                        e.currentTarget as HTMLLabelElement;
                                                    if (
                                                        !field.value.includes(
                                                            option,
                                                        )
                                                    ) {
                                                        el.style.backgroundColor =
                                                            "var(--muted)";
                                                    }
                                                }}>
                                                <input
                                                    type="checkbox"
                                                    checked={field.value.includes(
                                                        option,
                                                    )}
                                                    onChange={(e) => {
                                                        if (
                                                            e.currentTarget
                                                                .checked
                                                        ) {
                                                            field.onChange([
                                                                ...field.value,
                                                                option,
                                                            ]);
                                                        } else {
                                                            field.onChange(
                                                                field.value.filter(
                                                                    (item) =>
                                                                        item !==
                                                                        option,
                                                                ),
                                                            );
                                                        }
                                                    }}
                                                    style={{
                                                        cursor: "pointer",
                                                    }}
                                                />
                                                {option}
                                            </label>
                                        ))}
                                    </>
                                )}
                            />
                        </div>
                        {errors.dietaryPreferences && (
                            <p
                                style={{
                                    fontSize: "0.875rem",
                                    color: "var(--destructive)",
                                    marginTop: "0.5rem",
                                }}>
                                {errors.dietaryPreferences.message}
                            </p>
                        )}
                    </div>

                    {/* How You Heard About Us */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                fontSize: "0.875rem",
                                fontWeight: "600",
                                color: "var(--fg)",
                                marginBottom: "0.5rem",
                            }}>
                            How Did You Hear About Us? *
                        </label>
                        <select
                            {...register("howYouHeard", {
                                required:
                                    "Please select how you heard about us",
                            })}
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                borderRadius: "var(--radius)",
                                border: `1px solid ${
                                    errors.howYouHeard
                                        ? "var(--destructive)"
                                        : "var(--border)"
                                }`,
                                backgroundColor: "var(--card)",
                                color: "var(--fg)",
                                fontSize: "1rem",
                                cursor: "pointer",
                                transition: "border-color 0.2s ease",
                                boxSizing: "border-box",
                            }}
                            onFocus={(e) => {
                                if (!errors.howYouHeard) {
                                    (
                                        e.currentTarget as HTMLSelectElement
                                    ).style.borderColor = "var(--primary)";
                                }
                            }}
                            onBlur={(e) => {
                                (
                                    e.currentTarget as HTMLSelectElement
                                ).style.borderColor = errors.howYouHeard
                                    ? "var(--destructive)"
                                    : "var(--border)";
                            }}>
                            <option value="">Select an option</option>
                            <option value="search-engine">Search Engine</option>
                            <option value="social-media">Social Media</option>
                            <option value="friend">
                                Friend Recommendation
                            </option>
                            <option value="website">Found on a Website</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.howYouHeard && (
                            <p
                                style={{
                                    fontSize: "0.875rem",
                                    color: "var(--destructive)",
                                    marginTop: "0.25rem",
                                }}>
                                {errors.howYouHeard.message}
                            </p>
                        )}
                    </div>

                    {/* Subscription Frequency */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                fontSize: "0.875rem",
                                fontWeight: "600",
                                color: "var(--fg)",
                                marginBottom: "0.75rem",
                            }}>
                            Email Frequency *
                        </label>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.75rem",
                            }}>
                            <Controller
                                name="frequency"
                                control={control}
                                rules={{
                                    required:
                                        "Please select a subscription frequency",
                                }}
                                render={({ field }) => (
                                    <>
                                        {[
                                            {
                                                value: "weekly",
                                                label: "Weekly - New recipes every week",
                                            },
                                            {
                                                value: "bi-weekly",
                                                label: "Bi-weekly - Every two weeks",
                                            },
                                            {
                                                value: "monthly",
                                                label: "Monthly - Once a month",
                                            },
                                        ].map((option) => (
                                            <label
                                                key={option.value}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "0.75rem",
                                                    padding: "0.75rem",
                                                    borderRadius:
                                                        "var(--radius)",
                                                    backgroundColor:
                                                        field.value ===
                                                        option.value
                                                            ? "rgba(82, 183, 136, 0.1)"
                                                            : "transparent",
                                                    border: `2px solid ${
                                                        field.value ===
                                                        option.value
                                                            ? "var(--primary)"
                                                            : "transparent"
                                                    }`,
                                                    cursor: "pointer",
                                                    transition: "all 0.2s ease",
                                                }}
                                                onMouseEnter={(e) => {
                                                    const el =
                                                        e.currentTarget as HTMLLabelElement;
                                                    if (
                                                        field.value !==
                                                        option.value
                                                    ) {
                                                        el.style.backgroundColor =
                                                            "var(--muted)";
                                                    }
                                                }}
                                                onMouseLeave={(e) => {
                                                    const el =
                                                        e.currentTarget as HTMLLabelElement;
                                                    if (
                                                        field.value !==
                                                        option.value
                                                    ) {
                                                        el.style.backgroundColor =
                                                            "transparent";
                                                    }
                                                }}>
                                                <input
                                                    type="radio"
                                                    value={option.value}
                                                    checked={
                                                        field.value ===
                                                        option.value
                                                    }
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            e.currentTarget
                                                                .value,
                                                        )
                                                    }
                                                    style={{
                                                        cursor: "pointer",
                                                        accentColor:
                                                            "var(--primary)",
                                                    }}
                                                />
                                                <span
                                                    style={{
                                                        color: "var(--fg)",
                                                        fontWeight: "500",
                                                    }}>
                                                    {option.label}
                                                </span>
                                            </label>
                                        ))}
                                    </>
                                )}
                            />
                        </div>
                        {errors.frequency && (
                            <p
                                style={{
                                    fontSize: "0.875rem",
                                    color: "var(--destructive)",
                                    marginTop: "0.5rem",
                                }}>
                                {errors.frequency.message}
                            </p>
                        )}
                    </div>

                    {/* Marketing Checkbox */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.75rem",
                            padding: "1rem",
                            backgroundColor: "var(--muted)",
                            borderRadius: "var(--radius)",
                        }}>
                        <input
                            {...register("allowMarketing")}
                            type="checkbox"
                            id="marketing"
                            style={{
                                width: "1.25rem",
                                height: "1.25rem",
                                marginTop: "0.25rem",
                                cursor: "pointer",
                                accentColor: "var(--primary)",
                            }}
                        />
                        <label
                            htmlFor="marketing"
                            style={{
                                cursor: "pointer",
                                fontSize: "0.875rem",
                                flex: 1,
                            }}>
                            I'd also like to receive special offers, promotions,
                            and product recommendations
                        </label>
                    </div>

                    {/* Terms Checkbox */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.75rem",
                            padding: "1rem",
                            backgroundColor: "var(--muted)",
                            borderRadius: "var(--radius)",
                            borderLeft: `4px solid ${
                                errors.agreeToTerms
                                    ? "var(--destructive)"
                                    : "var(--primary)"
                            }`,
                        }}>
                        <input
                            {...register("agreeToTerms", {
                                required:
                                    "You must agree to the terms and conditions",
                                validate: (value) =>
                                    value === true ||
                                    "You must agree to continue",
                            })}
                            type="checkbox"
                            id="terms"
                            style={{
                                width: "1.25rem",
                                height: "1.25rem",
                                marginTop: "0.25rem",
                                cursor: "pointer",
                                accentColor: "var(--primary)",
                            }}
                        />
                        <div style={{ flex: 1 }}>
                            <label
                                htmlFor="terms"
                                style={{
                                    cursor: "pointer",
                                    fontSize: "0.875rem",
                                }}>
                                I agree to the Terms and Conditions and Privacy
                                Policy *
                            </label>
                            {errors.agreeToTerms && (
                                <p
                                    style={{
                                        fontSize: "0.875rem",
                                        color: "var(--destructive)",
                                        marginTop: "0.25rem",
                                    }}>
                                    {errors.agreeToTerms.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                            width: "100%",
                            padding: "1rem",
                            backgroundColor: isSubmitting
                                ? "var(--muted-fg)"
                                : "var(--primary)",
                            color: "white",
                            fontWeight: "bold",
                            fontSize: "1.125rem",
                            borderRadius: "var(--radius)",
                            border: "none",
                            cursor: isSubmitting ? "not-allowed" : "pointer",
                            transition: "background-color 0.2s ease",
                            opacity: isSubmitting ? 0.7 : 1,
                        }}
                        onMouseEnter={(e) => {
                            if (!isSubmitting) {
                                (
                                    e.currentTarget as HTMLButtonElement
                                ).style.backgroundColor =
                                    "rgba(255, 140, 66, 0.9)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isSubmitting) {
                                (
                                    e.currentTarget as HTMLButtonElement
                                ).style.backgroundColor = "var(--primary)";
                            }
                        }}>
                        {isSubmitting ? "Subscribing..." : "Subscribe Now"}
                    </button>
                </form>

                {/* Subscribers Count */}
                {subscribers.length > 0 && (
                    <div
                        style={{
                            marginTop: "3rem",
                            paddingTop: "2rem",
                            borderTop: "1px solid var(--border)",
                            textAlign: "center",
                        }}>
                        <p
                            style={{
                                color: "var(--muted-fg)",
                                fontSize: "0.875rem",
                            }}>
                            Total subscribers:{" "}
                            <strong style={{ color: "var(--primary)" }}>
                                {subscribers.length}
                            </strong>
                        </p>
                    </div>
                )}
            </div>
        </Layout>
    );
}
