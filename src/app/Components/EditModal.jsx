// 'use client'

// const EditModal = async() => {
  
// import {Envelope} from "@gravity-ui/icons";
// import {Button, Input, Label, Modal, Surface, TextField} from "@heroui/react"

// export function EditModal() {



//  const onSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData(e.currentTarget);

//     const destination = Object.fromEntries(formData.entries());

//     destination.price = parseFloat(destination.price);

//     console.log(destination);


//     // const res = await fetch("http://localhost:5000/destination", {
//     //   method: "POST",
//     //   headers: {
//     //     "content-type": "application/json",
//     //   },
//     //   body: JSON.stringify(destination),
//     // });

//     // const data = await res.json();

//     // console.log(data);


//     // e.target.reset();
//   };



//   return (
//     <Modal>
//       <div className="flex justify-end">
//         <Button variant="outline rounded-none m-5"> Edit</Button>
//     </div>
//       <Modal.Backdrop>
//         <Modal.Container placement="auto">
//           <Modal.Dialog className="sm:max-w-md">
//             <Modal.CloseTrigger />
//             <Modal.Header>
//               <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
//                 <Envelope className="size-5" />
//               </Modal.Icon>
//               <Modal.Heading>Contact Us</Modal.Heading>
//             </Modal.Header>
//             <Modal.Body className="p-6">
//               <Surface variant="default">
//                 <form onSubmit={onSubmit} className="p-10 space-y-8">
//                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         
//                          {/* Destination Name */}
//                          <div className="md:col-span-2">
//                            <TextField name="destinationName" isRequired>
//                              <Label>Destination Name</Label>
//                              <Input
//                                placeholder="Bali Paradise"
//                                className="rounded-2xl"
//                              />
//                              <FieldError />
//                            </TextField>
//                          </div>
               
//                          {/* Country */}
//                          <TextField name="country" isRequired>
//                            <Label>Country</Label>
//                            <Input
//                              placeholder="Indonesia"
//                              className="rounded-2xl"
//                            />
//                            <FieldError />
//                          </TextField>
               
               
//                          <div className="space-y-2">
//                            <label className="text-sm font-medium">
//                              Category
//                            </label>
               
//                            <select
//                              name="category"
//                              required
//                              className="w-full border rounded-2xl p-3"
//                            >
//                              <option value="">Select Category</option>
               
//                              <option value="Beach">Beach</option>
               
//                              <option value="Mountain">Mountain</option>
               
//                              <option value="City">City</option>
               
//                              <option value="Adventure">Adventure</option>
               
//                              <option value="Cultural">Cultural</option>
               
//                              <option value="Luxury">Luxury</option>
//                            </select>
//                          </div>
               
//                          {/* Price */}
//                          <TextField name="price" type="number" isRequired>
//                            <Label>Price (USD)</Label>
               
//                            <Input
//                              type="number"
//                              placeholder="1299"
//                              className="rounded-2xl"
//                            />
               
//                            <FieldError />
//                          </TextField>
               
//                          {/* Duration */}
//                          <TextField name="duration" isRequired>
//                            <Label>Duration</Label>
               
//                            <Input
//                              placeholder="7 Days / 6 Nights"
//                              className="rounded-2xl"
//                            />
               
//                            <FieldError />
//                          </TextField>
               
//                          {/* Departure Date */}
//                          <div className="md:col-span-2">
//                            <TextField
//                              name="departureDate"
//                              type="date"
//                              isRequired
//                            >
//                              <Label>Departure Date</Label>
               
//                              <Input
//                                type="date"
//                                className="rounded-2xl"
//                              />
               
//                              <FieldError />
//                            </TextField>
//                          </div>
               
//                          {/* Image URL */}
//                          <div className="md:col-span-2">
//                            <TextField name="imageUrl" isRequired>
//                              <Label>Image URL</Label>
               
//                              <Input
//                                type="url"
//                                placeholder="https://example.com/bali.jpg"
//                                className="rounded-2xl"
//                              />
               
//                              <FieldError />
//                            </TextField>
//                          </div>
               
//                          {/* Description */}
//                          <div className="md:col-span-2">
//                            <TextField name="description" isRequired>
//                              <Label>Description</Label>
               
//                              <TextArea
//                                placeholder="Describe the travel experience..."
//                                className="rounded-3xl"
//                              />
               
//                              <FieldError />
//                            </TextField>
//                          </div>
//                        </div>
               
//                        {/* Submit Button */}
               
//                        <Button
//                          type="submit"
//                          variant="outline"
//                          className="rounded-none w-full bg-cyan-500 text-white"
//                        >
//                          Add Destination
//                        </Button>
//                      </form>
//               </Surface>
//             </Modal.Body>
//             <Modal.Footer>
//               <Button slot="close" variant="secondary">
//                 Cancel
//               </Button>
//               <Button slot="close">Send Message</Button>
//             </Modal.Footer>
//           </Modal.Dialog>
//         </Modal.Container>
//       </Modal.Backdrop>
//     </Modal>


//     );
// };

// export default EditModal;