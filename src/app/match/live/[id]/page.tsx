// "use client"
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { useEffect, useState } from 'react';
// import moment from 'moment';

// // Create a socket connection
// import io from 'socket.io-client';
// import SoccerField from '@/components/soccerField/page';
// import ViewTeam from '@/components/exercises/page';
// const socket = io();

// export default function Home({ params }: { params: { id: string } }) {
//   const { id } = params
//   const [match, setMatch] = useState({
//     _id: '',
//     homeTeam: '',
//     visitingTeam: '',
//     datetime: '',
//     Stadium: '',
//     report: [],
//     capacity: 0,
//     interval: { interval: false, endOfInterval: false },
//     result: [0, 0],
//     gameOver: false,
//   })
//   const matchTime = new Date(match.datetime)
//   const router = useRouter()
//   let now = new Date()

//   const [logMatch, setLogMatch] = useState<Array<Object>>([{}]);
//   const [messageInput, setMessageInput] = useState<string>('');
//   const [conectado, setConectado] = useState<boolean>(false);
//   const [timer, setTimer] = useState<number>(false);
//   const [moves, setMoves] = useState<Array>([4, true, 0]);

//   const ball = logMatch.length > 0 ? logMatch[logMatch.length - 1].move + 5 : 10

//   const intervalo = match.interval.interval && match.interval.endOfInterval != true ? true : false

//   useEffect(() => {
//     httpRequest()
//     // Manipule mensagens recebidas do servidor
//     socket.on('receive', (message: Object) => {
//       console.log(message)
//       if (message.result)
//         setLogMatch(message.result);
//       if (message.match)
//         setMatch(message.match);
//       if (message.time)
//         setTimer(((message.time + 1) * 0.75).toFixed(0));
//       if (message.moves)
//         setMoves(message.moves);
//     });

//     return () => {
//       // Desconecte-se do servidor quando o componente for desmontado
//       // socket.disconnect();
//     }
//   }, [])

//   // Envie uma mensagem para o servidor
//   const connectRoom = () => {
//     socket.emit("join_room", id);
//     socket.emit("join_room", id);
//   };

//   const httpRequest = async () => {
//     console.log('requisitando')
//     const response = await fetch(`/api/match/${id}`)
//     const data = await response.json()
//     console.log(data.match)
//     setMatch(data.match)
//   }

//   const verifyMatchTimeEnd = () => {
//     const dt = new Date(match.datetime)
//     let timeDiff = Math.abs(dt.getTime() - now.getTime());
//     let diffDays = Math.ceil(timeDiff / (1000 * 3600 * 1));
//     if (match.gameOver || diffDays > 1)
//       return router.replace(`/match/${id}`)
//   }

//   // if (match.datetime)
//   //   verifyMatchTimeEnd()

//   // if (match._id && !conectado) {
//   if (!conectado) {
//     connectRoom()
//     setConectado(true)
//     console.log('conectado')
//   }

//   return (
//     <div>
//       <div
//         style={{
//           display: 'flex', justifyContent: 'space-evenly', alignItems: 'flex-start', flexDirection: 'row', flexWrap: 'wrap', padding: 10,
//         }}
//       >
//         <ViewTeam team={match.homeTeam} />
//         <div>

//           <h3 style={{ textAlign: 'center' }}>{timer}'</h3>
//           <div
//             style={{
//               display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row', flexWrap: 'nowrap',
//             }}
//           >
//             <h1>{match.result[0]}</h1>
//             <h2>x</h2>
//             <h1>{match.result[1]}</h1>
//           </div>
//           {/* Statics */}
//           <div
//             style={{
//               display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row', flexWrap: 'nowrap',
//             }}
//           >
//             <div>% bola</div>
//             <div>Teste</div>
//             <div>Vitoria</div>
//           </div>
//           {/* Field */}
//           <div>
//             <SoccerField position={moves[0]} visible={true} />
//           </div>
//           {/* report */}
//           <div>
//             {
//               logMatch.map((log, index) => (
//               <div key={index}>
//                 <div>
//                   <p>{log.team}</p>
//                   <p>
//                     {log.message}
//                   </p>
//                   <p>{log.jogador}</p>

//                   <p>{log.time}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//           {/* moves */}
//           <div>
//             {logMatch.map((log, index) => (
//               <div key={index}>
//                 <div>
//                   <p>{log.team}</p>
//                   <p>
//                     {log.message}
//                   </p>
//                   <p>{log.jogador}</p>

//                   <p>{log.time}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//           {/* Apostas */} 
//           <div>

//           </div>
//           {/* Chat */}
//           <div>

//           </div>

//         </div>
//         <ViewTeam team={match.visitingTeam} />
//       </div>
//       <h1>Live {id}</h1>


//       {
//         matchTime > now &&
//         <div>
//           <h3>Aguardando partida começar</h3>
//           <h4>Partida começa às {moment(matchTime).format('HH:mm')}</h4>
//         </div>
//       }
//       {
//         !match.gameOver &&
//         <div>
//           <h1>Partida em andamento</h1>
//         </div>
//       }
//       <div>
//         {logMatch.map((log, index) => (
//           <div key={index}>
//             <div>
//               <p>{log.team}</p>
//               <p>
//                 {log.message}
//               </p>
//               <p>{log.jogador}</p>

//               <p>{log.time}</p>
//             </div>
//           </div>
//         ))}
//       </div>


//     </div>
//     // <div>
//     //   {
//     //     !match
//     //       ?
//     //       <h1>Partida encerrada <Link href='/' >Retornar</Link></h1>
//     //       :
//     //       <div>
//     //         <h1>Partida ao vivo {id}</h1>

//     //         {
//     //           intervalo
//     //             ?
//     //             <div>
//     //               <h3>Show do intervalo</h3>
//     //               <p>Apoie o jogo do bicho, pois ele fomenta atividades com desenvolvimento financeiro nos bairros.</p>
//     //             </div>
//     //             :
//     //             <div>
//     //               {
//     //                 match.primeiro &&
//     //                 <div>
//     //                   <h3>1 Tempo</h3>
//     //                   {
//     //                     match?.primeiro.map((num, index) => (
//     //                       <span key={index}> {num} </span>
//     //                     ))
//     //                   }
//     //                 </div>
//     //               }

//     //               {
//     //                 match.segundo &&
//     //                 <div>
//     //                   <h3>2 Tempo</h3>
//     //                   {
//     //                     match?.segundo.map((num, index) => (
//     //                       <span key={index}> {num} </span>
//     //                     ))
//     //                   }
//     //                 </div>
//     //               }

//     //               {
//     //                 match.fimjogo &&
//     //                 <div>
//     //                   <h3>Jogo encerrado</h3>
//     //                   <Link href='/'>Retornar</Link>
//     //                 </div>
//     //               }
//     //             </div>
//     //         }
//     //       </div>
//     //   }
//     //   <Link href='/'>Retornar</Link>
//     // </div>
//   );
// }
